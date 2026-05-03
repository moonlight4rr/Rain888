(window.webpackJsonpForReact = window.webpackJsonpForReact || []).push([[8], {
    "+zrp": function(e, t, n) {
        "use strict";
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("b5fu")
          , g = function(e) {
            function t(e) {
                o()(this, t);
                var n = u()(this, (t.__proto__ || r()(t)).call(this, e));
                return n.checkboxSelected = !1,
                n.state = {
                    display: "none"
                },
                n
            }
            return d()(t, e),
            c()(t, [{
                key: "clickConfirm",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    this.props.notHide || this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll(),
                    m.a.call(this.props.confirmCallback, this.state.checkboxSelected)
                }
            }, {
                key: "clickCancel",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    this.props.notHide || this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll(),
                    m.a.call(this.props.cancelCallback, this.state.checkboxSelected)
                }
            }, {
                key: "closeDialog",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    this.props.notHide || this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll()
                }
            }, {
                key: "clickHide",
                value: function(e, t) {
                    t && (t.stopPropagation(),
                    t.preventDefault()),
                    "bg" === e && this.props.clickBgDisabled || (this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll(),
                    m.a.call(this.props.hideCallback, this.state.checkboxSelected))
                }
            }, {
                key: "clickCheckbox",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault());
                    var t = this.state.checkboxSelected;
                    this.setState({
                        checkboxSelected: !t
                    })
                }
            }, {
                key: "componentDidMount",
                value: function() {
                    this.setState({
                        display: ""
                    }),
                    this.ui = n("u/J7"),
                    this.ui.disableScroll()
                }
            }, {
                key: "render",
                value: function() {
                    return f.a.createElement("div", null)
                }
            }, {
                key: "show",
                value: function() {
                    this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll()
                }
            }]),
            t
        }(f.a.Component);
        t.a = g
    },
    "/O6k": function(e, t, n) {
        "use strict";
        var a = n("n2/S")
          , r = n("b5fu")
          , i = n("ouH+")
          , o = n("ii9O");
        t.a = {
            apiRequest: function(e, t, n, s, c, l, u, p, d, h) {
                var f = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : {};
                r.a.call(a.a.apiRequest, e, t, n, s, c, l, u, p, d, h, f),
                document.eventList || (document.eventList = {}),
                document.eventList.FORCE_LOGIN || (document.eventList.FORCE_LOGIN = !0,
                document.addEventListener("FORCE_LOGIN", function(e) {
                    i.a.login(null, null, null, function() {
                        o.a.back()
                    })
                })),
                document.eventList.RISK_CONTROL || (document.eventList.RISK_CONTROL = !0,
                document.addEventListener("RISK_CONTROL", function(e) {
                    var t = (e.detail || {}).verifyAuthToken || 0;
                    o.a.forward("psnl_verification.html?VerifyAuthToken=" + t)
                }))
            }
        }
    },
    "0/H4": function(e, t, n) {},
    "0Dta": function(e, t, n) {
        "use strict";
        n.d(t, "c", function() {
            return g
        }),
        n.d(t, "a", function() {
            return v
        }),
        n.d(t, "b", function() {
            return S
        });
        var a = n("QbLZ")
          , r = n.n(a)
          , i = n("8wto")
          , o = n("GoyQ")
          , s = n.n(o)
          , c = n("Znm+")
          , l = n.n(c)
          , u = /\/\/([\w+.]+)\//;
        var p = /(t\d+img|testimg|img1|pinduoduoimg)\.yangkeduo\.com|images.pinduoduo.com/;
        function d(e) {
            return function(e) {
                return (e.match(u) || [])[1] || ""
            }(e).match(p)
        }
        var h = /\/image\/(.+?)\//;
        var f = function(e) {
            var t = e.watermark
              , n = e.width;
            if (!n)
                return t;
            var a = function(e) {
                var t = h.exec(e);
                return t && t[1]
            }(t);
            if (!a)
                return t;
            var r = Object(i.a)(a) + "?imageMogr2/thumbnail/" + n + "x"
              , o = Object(i.b)(r);
            return t.replace(a, o)
        };
        function m(e) {
            var t = e.strip
              , n = e.sharpen
              , a = e.thumbnail
              , r = e.radius
              , i = e.sigma
              , o = [];
            return n && o.push("/sharpen/" + n),
            t && o.push("/strip"),
            r && i && o.push("/blur/" + r + "x" + i),
            a && a.width && o.push("/thumbnail/" + a.width + "x"),
            o.length ? "imageMogr2" + o.join("") : ""
        }
        function g(e) {
            return e.replace(/^http:\/\//, "https://")
        }
        var _ = {
            resizeWidth: 1300,
            quality: 80,
            strip: !0
        }
          , v = function(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : _;
            e = e || "";
            var n = r()({}, t, {
                sharpen: function(e) {
                    return l()(e) ? 70 : e
                }(t.sharpen),
                prefitWidth: function(e) {
                    return l()(e) && e ? 400 : e
                }(t.prefitWidth),
                watermark: function(e) {
                    var t = s()(e) ? e : {
                        image: e
                    };
                    return r()({}, t, {
                        blogo: 2
                    })
                }(t.watermark),
                blur: function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                      , t = e.radius
                      , n = e.sigma;
                    return (t || n) && (n = n || 1,
                    t = t || 1),
                    {
                        radius: t,
                        sigma: n
                    }
                }(t.blur)
            });
            return d(e) ? (e.indexOf(".gif") >= 0 && (n.sharpen = !1),
            n.webpEnable && (n.quality = n.quality || 70,
            n.sharpen = n.sharpen || 50),
            g(function(e) {
                return e.split("?")[0]
            }(e)) + function(e) {
                var t = e.webpEnable
                  , n = e.quality
                  , a = e.resizeWidth
                  , r = e.strip
                  , i = e.plainWatermark
                  , o = e.sharpen
                  , s = e.prefitWidth
                  , c = e.watermark
                  , l = e.blur
                  , u = l.radius
                  , p = l.sigma
                  , d = [];
                d.push(m({
                    thumbnail: {
                        width: s
                    }
                }));
                var h = i || function(e) {
                    var t = e.image
                      , n = e.gravity
                      , a = e.dx
                      , r = e.dy
                      , i = e.blogo
                      , o = [];
                    return t ? (i && o.push("/blogo/" + i),
                    t && o.push("/image/" + t),
                    n && o.push("/gravity/" + n),
                    a && o.push("/dx/" + a),
                    r && o.push("/dy/" + r),
                    o.length ? "watermark/1" + o.join("") : "") : ""
                }(c);
                return s && (h = f({
                    watermark: h,
                    width: s
                })),
                d.push(h),
                d.push(m({
                    sharpen: o,
                    strip: r,
                    radius: u,
                    sigma: p
                })),
                d.push(function(e) {
                    var t = e.mode
                      , n = e.width
                      , a = e.height
                      , r = e.format
                      , i = e.quality
                      , o = e.rQuality
                      , s = e.lQuality
                      , c = [];
                    return t && (n || a) && (c.push("/" + t),
                    n && c.push("/w/" + n),
                    a && c.push("/h/" + a)),
                    i && c.push("/q/" + i),
                    r && c.push("/format/" + r),
                    o && c.push("/rq/" + o),
                    s && c.push("/lq/" + s),
                    c.length ? "imageView2" + c.join("") : ""
                }({
                    mode: "2",
                    width: a,
                    quality: n,
                    format: t ? "webp" : ""
                })),
                (d = d.filter(function(e) {
                    return !!e
                })).length ? "?" + d.join("%7C") : ""
            }(n)) : e
        };
        function S(e, t) {
            return v(e, r()({}, _, {
                webpEnable: t
            }))
        }
    },
    "0P1e": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return p
        });
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("EJiy")
          , o = n.n(i)
          , s = {
            unknown: 0,
            wifi: 1,
            "2g": 2,
            "3g": 3,
            "4g": 4
        }
          , c = "unknown"
          , l = s[c];
        function u() {
            return new r.a(function(e) {
                if ("object" === ("undefined" == typeof window ? "undefined" : o()(window)) && window.WeixinJSBridge && window.wx && window.wx.getNetworkType)
                    return e(new r.a(function(e) {
                        window.wx.ready(function() {
                            window.wx.getNetworkType({
                                success: function(t) {
                                    e(t && t.networkType)
                                },
                                fail: function() {
                                    e(c)
                                }
                            })
                        })
                    }
                    ));
                e("object" === ("undefined" == typeof navigator ? "undefined" : o()(navigator)) && navigator.connection && navigator.connection.effectiveType)
            }
            )
        }
        function p() {
            return u().then(function(e) {
                return s[e] || l
            })
        }
    },
    "1/kQ": function(e, t, n) {
        "use strict";
        var a = n("iCc5")
          , r = n.n(a)
          , i = n("V7oC")
          , o = n.n(i)
          , s = n("h3qu")
          , c = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                r()(this, e),
                this.cache = {},
                this.ua = t
            }
            return o()(e, [{
                key: "platform",
                get: function() {
                    return Object(s.f)(this.ua)
                }
            }, {
                key: "system",
                get: function() {
                    return Object(s.g)(this.ua)
                }
            }, {
                key: "systemVersion",
                get: function() {
                    return Object(s.h)(this.ua)
                }
            }, {
                key: "version",
                get: function() {
                    return ""
                }
            }, {
                key: "isNativePlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isLiteNativePlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isTinyNativePlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isMecoCore",
                get: function() {
                    return !1
                }
            }, {
                key: "isMajiabaoNativePlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "wechatVersion",
                get: function() {
                    return ""
                }
            }, {
                key: "wechatPlatform",
                get: function() {
                    return ""
                }
            }, {
                key: "isSupportHistoryAPI",
                get: function() {
                    return !1
                }
            }, {
                key: "isPureWeChatPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isWeChatMiniProgram",
                get: function() {
                    return !1
                }
            }, {
                key: "isWeChatPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isAndroidWeChatPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isIOSWeChatPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isEmbeddedBrowser",
                get: function() {
                    return !1
                }
            }, {
                key: "isSupportWechatFloatingWindow",
                get: function() {
                    return !1
                }
            }, {
                key: "isShowSMAlertPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isQQPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isPureQQPlatform",
                get: function() {
                    return !1
                }
            }, {
                key: "isQQMiniProgram",
                get: function() {
                    return !1
                }
            }, {
                key: "isWeiboPlatform",
                get: function() {
                    return !1
                }
            }]),
            e
        }();
        t.a = c
    },
    "19V+": function(e, t, n) {
        "use strict";
        var a = n("EJiy")
          , r = n.n(a)
          , i = n("SJUw")
          , o = n.n(i)
          , s = n("xnWZ")
          , c = n("b9VB");
        n("xT7C");
        var l = {};
        l = function() {
            var e = {
                SpinnerStyle: {
                    Default: 0,
                    NewStyle: 1
                }
            };
            return e.currentStyle = e.SpinnerStyle.NewStyle,
            e.init = function(t) {
                var a = document.querySelector("#pin-spinner");
                if (a)
                    return a;
                switch (a = document.createElement("div"),
                e.currentStyle) {
                case e.SpinnerStyle.Default:
                    a.innerHTML = n("tf5S");
                    break;
                case e.SpinnerStyle.NewStyle:
                    a.innerHTML = n("SmUH");
                    break;
                default:
                    a.innerHTML = n("tf5S")
                }
                var r = a.firstChild;
                return document.body.appendChild(r),
                e.currentStyle == e.SpinnerStyle.NewStyle && (document.getElementById("imgInit").src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QAAAAAAAD5Q7t/AAAACXBIWXMAAAsSAAALEgHS3X78AAAGwElEQVRo3u2af4wdVRXHP2/XLm1BTMCCtGNLEQS6nUoVEiIwUEkMDTGZBqq0JOrQSBSE4sMKhEMW5aQCtg0W6w9Qp4Gm/AGUMRL5IabJiKSgQnWEVi1gy0CXrcJCIuiybPnjztvO3jfv7XvPNwYSvskme879ce537o9z7rmvQskQkRnACcBOVd1Xpq2ekoksBXYDMbBHRJa/Z8kAa4Fp2f9TM/ndRUZEjhSRD7VQ9aOW/JEW+p4uIrNKJ5MZug/YCwyJyMpOjDbpfwkwCKQiEovIEaWRAS4HfKAC9AFrRWR+l4jMAELgg5nqDGB1mWSOseReYH03yGQDt5fu3DLJ3FugW5Qtj44hIicBFxUU3VMaGVV9CHiwoGitiEz9H/isLxjLM8DtpZHJ8A3gLUs3F7iiExaZLzqjyI6qjpZKRlV3AhsKiq4VkaPaJDIVWFNQ9EtVfbjdsXXqNL8N2KHJIcB3Ld1uS37JklcBsy3df4ErOxlUxfpS04GNwBJgBzCgqvcVNRSRrwI/stT7gY+p6vNZnaXAncBBwAhwoarek5UdjPEph1h9rFHVVQ1sngrcDHwaEyJdoKpDtXJ7Zq4GlgIfAFxgi4g8ICLzCvq+HfhTwceZUxNU9W5MFHA6MLNGJMNhBUQGgRsKSMwWkc3AY5j91QssAm5pNjNbgbMKBj4K3AZcp6qv5OqfCfwm6xzg78ACVf0PLaDA3pdU9Y5c+TSgClzLgRgvjxdUdXyZ9uZLPM87DvAKGvUApwArPM/7t+d5T8VxPBbH8W7P8x7PPsrDwApVfb0VIpm9ezF7ZAi4UVU3ZSQqnuctAyLMkp/SoItfxXE87vvsmekDvgdcgllqjfA0sExVk1YH3ipEZCawGTizSbX9wF3Apao6XFNOGLCqjgArReQnmHD9nAad9WO88/HdJgP8bBIiTwGXqerv7IJKk0a1KPZm4NgGVQ5W1Te6yURE9lJ8VdgLCLBRVceK2jb1M9mx3A98E7D3wm+7TSTDA5Y8glklx6vqzxsRgeb7okZoBBN7bQYGgMWYuOniEoiACZemAadhjmJR1V0l2Xof/xdUAETkEuAawGlSdwyzvL6mqo+WPbB169YtwlwN5tF8bw8CA9Vq9baKiJyI8RuVFmwAvAjMUdW3SyQyJbMzo8UmbwP9PcD8NogAzGrDSKc4sk0bvcD8Hkyw2M5X3qOqgyWTeQkzM61iFHiyR1X/BqwAngVeneTvj8D5JROhWq2OAedl9iYb0x4gqFarz5c9rvfRKVre+Gma9gGXAudijmhxHKflcL9VhGHYh7m/nAZsA9YEQTDcNTJpmhYFnFscxzmvBDI3Ad/KqYYwPnBjEARjzdo2DTTTNJ2XpukjwBbqI2c/TdNpdB8XWvIRmGvBH8IwbHY1KCaTpumH0zTdgDm2z27Qdgho6XrcJl5ooF8IbA3DcHMYhrOLKkxYZmmaVjDR8GpMwqER/gksdxzn191mEobhAuAXwNFNqr2JybfdEATBeELSJrMSK+NhYRT4ITDgOM4wQJIkJwJfAFJgk+u6Lc9WFEU9GL+1ALjf9/1tGaFaIuNq6jM4eawPgmD8WcUm0yg7AybHfKXjOM/UFEmS9ANPANMz1aPAWa7rthRRRFG0iQN7ZAw4x/f98dkOw3AWJidxAcWH1e4gCI6uCfae+UtBg13A5xzHWZwnkuHWHBEw+bFT7Q7iOK7LrkRRdBQTN3sPsCGKor6aIgiCF4MgWI5J+j1eMLYdWB3k8R1ge/b/q5jrcr/jOPfbvSRJsgSTiLMx7nviOP5UHMc7gJE4jp+O4/iTuXpvYK7EeRwHXGZ3GATBtozQCg6keP+BWYrjqJu67BCYA7zsOM6bBYMlSZKpGMdpPwY96Lru4hyZ3wMn58q3e563MDc7twJfL/gYH/d9/+Ui22EYTsFkSfcEQTDhlaAuB+A4zv6MdTNcUUDkLcz9PY+FlrzAkq8HlgGH53SHAgp8pchwdno9V1TW9itAkiQzMeGGjQ2u6+60dL2WPMGe7/v/ygjZuCiKopNpE508aaym/rjch3nm6AQ/pv7g6QHWRVHUzqWxPTJJkpwCfLGg6DrXdYc7YeL7/ij1yxNMtv/zpZEBvkz9obEd+GknRHKEHsEkyYvslUZmuEBXbdVJToJVmBeBPF4rk8wtHPBDAOtd193aBSL4vr8LuAqT4QdzHR4ojYzruvswfuN04BOu63b15ya+738f83Ouz2B8zV/bad/WadEu4jgexKSNanjF87zDO+1vMpT9Ey37AfcHZRordWYA4jj+LMbz/9nzvLbf9tvBO0XbJi+MSyc4AAAAAElFTkSuQmCC"),
                document.getElementById("pin-spinner")
            }
            ,
            e.show = function(t) {
                if (t = t || "",
                s.b.isModuleVersion)
                    e.currentStyle == e.SpinnerStyle.NewStyle ? o.a.callNative("JSUIControl", "showLoading", {
                        loading_style: "2",
                        message: t
                    }) : o.a.callNative("JSUIControl", "showLoading");
                else {
                    var n = e.init(t)
                      , a = document.getElementById("ps-background")
                      , r = document.getElementById("msgInit")
                      , i = document.getElementById("pin-spinner");
                    r.innerHTML = t,
                    n.style.display = "block",
                    e.currentStyle == e.SpinnerStyle.NewStyle && (a.style.display = "block"),
                    i.className = t ? "hasMessageText pin-spinner-2" : "pin-spinner-2"
                }
            }
            ,
            e.showH5 = function() {
                (e.init().style.display = "block",
                e.currentStyle == e.SpinnerStyle.NewStyle) && (document.getElementById("ps-background").style.display = "none")
            }
            ,
            e.showWithoutBg = function() {
                s.b.isModuleVersion ? o.a.callNative("JSUIControl", "showLoading") : e.showH5()
            }
            ,
            e.hideH5 = function() {
                e.init().style.display = "none"
            }
            ,
            e.hide = function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                if (s.b.isModuleVersion ? o.a.callNative("JSUIControl", "hideLoading") : e.hideH5(),
                c.ssrDetect && !Object(c.ssrDetect)() && "object" === ("undefined" == typeof window ? "undefined" : r()(window)) && !window.__fmp) {
                    window.__fmp = Date.now();
                    var n = window.performance;
                    if (n && n.timing && n.timing.loadEventStart)
                        new c.a(t).send()
                }
            }
            ,
            e
        }();
        t.a = l
    },
    "19Zw": function(e, t, n) {
        "use strict";
        n.d(t, "b", function() {
            return i
        }),
        n.d(t, "a", function() {
            return s
        });
        n("q1tI"),
        n("i8i4");
        var a = n("KoDT")
          , r = {};
        function i() {
            return r.isNativePlatform
        }
        r = Object(a.b)(window.navigator.userAgent);
        var o = void 0;
        function s() {
            return o || (o = document.createElement("div"),
            document.body.appendChild(o),
            o)
        }
    },
    "1Alh": function(e, t, n) {},
    "1X4t": function(e, t, n) {
        "use strict";
        var a = n("QbLZ")
          , r = n.n(a)
          , i = n("gV2r")
          , o = n("KoDT")
          , s = n("h3qu")
          , c = n("gDS+")
          , l = n.n(c)
          , u = n("4d7F")
          , p = n.n(u)
          , d = n("Rn+g")
          , h = n.n(d)
          , f = n("MLWZ")
          , m = n.n(f)
          , g = n("SJUw")
          , _ = n.n(g)
          , v = Object(o.b)(window.navigator.userAgent).version
          , S = Object(s.c)(v, "4.69.0") >= 0;
        function y(e) {
            return new p.a(function(t, n) {
                var a = "post" === e.method && e.data ? e.data : ""
                  , i = {
                    method: e.method.toUpperCase(),
                    url: m()(e.url, e.params, e.paramsSerializer),
                    headers: r()({}, e.headers, {
                        Referer: location.href,
                        "p-mode": "1"
                    }),
                    data: a
                };
                S && (i.force_anti_token = !!e.useNativeAntiToken),
                i.encode_resp = void 0 === e.encodeNativeResponse || e.encodeNativeResponse;
                var o = {
                    nativeParams: i,
                    config: e
                };
                function c(e) {
                    return e.headers && e.headers.AccessToken && (e.headers.AccessToken = e.headers.AccessToken.length),
                    e
                }
                _.a.callNative("JSNetwork", "request", i, function(a) {
                    var r = a.status
                      , i = a.response
                      , s = a.response_encoded
                      , c = void 0 === s || s
                      , l = {
                        data: null,
                        status: r,
                        statusText: "" + r,
                        config: e,
                        headers: {},
                        request: o
                    };
                    try {
                        l.data = JSON.parse(c ? decodeURIComponent(i) : i)
                    } catch (e) {
                        0,
                        l.data = {
                            error_msg: e.message,
                            error_code: 0
                        }
                    }
                    h()(t, n, l)
                }, function(t, a) {
                    var r = new Error("native request error: " + a);
                    r.errorCode = a,
                    r.nativeErrorCode = a,
                    r.request = o,
                    r.errorType = "api_error_app",
                    r.config = e,
                    r.toJSON = function() {
                        return {
                            message: this.message,
                            nativeParams: c(this.request.nativeParams),
                            config: c(this.config),
                            errorCode: this.errorCode,
                            nativeErrorCode: this.nativeErrorCode
                        }
                    }
                    ,
                    Object(s.c)(v, "4.0.0") > 0 && _.a.callNative("JSLogger", "log", {
                        module: "h5-isomorphic-request",
                        message: e.url + " failed, " + l()(c(i)),
                        level: 4
                    });
                    n(r)
                })
            }
            )
        }
        var A = n("tQ2B")
          , E = n.n(A);
        function C(e) {
            return E()(e).catch(function(t) {
                throw t.config = t.config || e,
                t
            })
        }
        var b = n("AGSb")
          , I = n("mj+i")
          , T = n("Fcpp")
          , w = n("UxpZ")
          , N = n("mG/U")
          , k = n("ouH+")
          , R = n("ii9O")
          , P = n("IgcI")
          , D = n("MpJ2")
          , L = function() {
            var e = Object(o.a)()
              , t = e.platform
              , n = e.version
              , a = t === s.a.PddIOS && Object(s.c)(n, "4.45.0") >= 0
              , r = t === s.a.PddAndroid && Object(s.c)(n, "4.40.0") >= 0;
            return a || r
        }()
          , O = function() {
            return {
                responseError: function(e) {
                    var t = parseInt(e.errorCode, 10);
                    switch (t) {
                    case N.a.AUTHENTICATION_FAILED:
                        k.a.login(null, null, null, function() {
                            return R.a.back()
                        });
                        break;
                    case N.a.API_SERVICE_BUSY:
                        !function(e) {
                            P.default ? P.default.delayLoad(e) : Object(P.delayLoad)(e)
                        }(+(e.response.data || {
                            error_sec: 60
                        }).error_sec || 60);
                        break;
                    case 54001:
                        !function(e) {
                            if (L)
                                return;
                            var t = e.verify_auth_token;
                            localStorage.setItem("VerifyAuthToken", t),
                            R.a.forward("/psnl_verification.html?VerifyAuthToken=" + t)
                        }(e.response.data || {});
                        break;
                    default:
                        e.config && e.config.defaultErrorHandler ? e.config.defaultErrorHandler(e) : function(e) {
                            P.default ? P.default.showToast(e) : Object(P.showToast)(e)
                        }(Object(N.b)(t))
                    }
                    throw e
                }
            }
        };
        n.d(t, "a", function() {
            return W
        });
        var M = "//apiv2.hutaojie.com/"
          , U = "https://api.pinduoduo.com/"
          , W = function(e, t) {
            var n = e.pageInfo
              , a = e.useGlbDomain
              , c = Object(o.a)()
              , u = c.isNativePlatform
              , d = c.isTinyNativePlatform
              , h = u || d
              , f = Object(i.a)(r()({
                baseURL: function(e) {
                    e = e || "csr.yangkeduo.com" === location.hostname;
                    var t = Object(s.k)() ? "https:" : location.protocol
                      , n = location.href.includes("hutaojie") ? t + M : U
                      , a = location.protocol + "//" + location.host + "/proxy/api/";
                    return e ? n : a
                }(a || h),
                withCredentials: !0,
                adapter: h ? y : C,
                headers: {}
            }, t))
              , g = f.http;
            return (0,
            f.usePlugins)([{
                response: function(e) {
                    var t = e.data
                      , n = e.config
                      , a = e.request;
                    if (t && t.error_code && !0 !== t.success) {
                        var r = t.error_msg || "unknown biz error"
                          , i = new Error(r);
                        throw i.errorType = "api_biz_error",
                        i.errorCode = t.error_code,
                        i.config = n,
                        i.request = a,
                        i.response = e,
                        i
                    }
                    return e
                },
                responseError: function(e) {
                    if (!e.response)
                        throw e.errorType = "api_http_error",
                        e;
                    var t = e.response.data;
                    throw t && t.error_code && (e.message = t.error_msg || e.message,
                    e.errorCode = t.error_code,
                    e.errorType = "api_biz_error"),
                    e
                }
            }, function(e) {
                var t = Object(o.a)().isNativePlatform
                  , n = function(n) {
                    var a = n.response
                      , r = n.config
                      , i = {
                        op: "real_error",
                        sub_op: "api_error",
                        url: r.method + ":" + r.url,
                        page_url: location.href,
                        error_code: n.errorCode,
                        error_message: n.message,
                        error_type: n.errorType,
                        params: l()({
                            params: r.params,
                            data: r.data
                        })
                    };
                    if (!a)
                        throw i.errorCode = i.errorCode || 0,
                        T.a.trackingRecord(i),
                        n;
                    var o = a.status
                      , s = a.statusText
                      , c = a.data || {
                        error_code: 0
                    };
                    throw n.errorCode = n.errorCode || c.error_code,
                    i.http_code = o,
                    i.statusText = s,
                    i.resData = a.data,
                    T.a.trackingRecord(i),
                    t || w.a.tracking({
                        requestTime: r.requestTime,
                        resTimeConsume: Date.now() - r.requestTime,
                        reqData: {
                            params: r.params,
                            data: r.data
                        },
                        resData: a.data,
                        apiUrl: m()(r.url, r.params, r.paramsSerializer),
                        statusCode: parseInt(c.error_code, 10) || o,
                        errorCode: c.error_code,
                        pageId: e.pageId
                    }),
                    n
                };
                return t ? {
                    responseError: n
                } : {
                    request: function(e) {
                        return e.requestTime = Date.now(),
                        e
                    },
                    response: function(t) {
                        var n = t.data
                          , a = t.config;
                        return a.resTimeConsume = Date.now() - t.config.requestTime,
                        w.a.tracking({
                            requestTime: a.requestTime,
                            resTimeConsume: a.resTimeConsume,
                            reqData: {
                                params: a.params,
                                data: a.data
                            },
                            resData: n,
                            apiUrl: m()(a.url, a.params, a.paramsSerializer),
                            statusCode: 200,
                            pageId: e.pageId
                        }),
                        t
                    },
                    responseError: n
                }
            }(n), {
                request: function(e) {
                    var t = e.headers;
                    "post" === e.method && (t["Content-Type"] = "application/json;charset=UTF-8");
                    var n = localStorage.getItem("AccessToken");
                    n && (t.AccessToken = n);
                    var a = L ? null : localStorage.getItem("VerifyAuthToken");
                    return a && (t.VerifyAuthToken = a),
                    e
                }
            }, {
                request: function(e) {
                    return (Object(s.k)() ? Object(D.h)().then(function(e) {
                        return e.user_id
                    }).catch(function() {
                        return 0
                    }) : p.a.resolve(0)).then(function(t) {
                        return e.params = r()({
                            pdduid: t || parseInt(Object(b.a)("pdd_user_id"), 10) || 0,
                            is_back: "1" === Object(I.e)(window.location.search).is_back ? "1" : null
                        }, e.params),
                        e
                    })
                }
            }, O(), {
                response: function(e) {
                    return e.config.useRawResponse ? e : e.data
                }
            }]),
            g
        }
    },
    "20zl": function(e, t, n) {},
    "2aGa": function(e, t, n) {},
    "2b+V": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return s
        });
        var a = n("q1tI")
          , r = n.n(a)
          , i = n("i8i4")
          , o = n.n(i);
        function s(e, t) {
            var a = n("3OsT");
            o.a.render(r.a.createElement(a.Provider, {
                value: {
                    insertCss: function() {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
                            t[n] = arguments[n];
                        var a = t.map(function(e) {
                            return e._insertCss()
                        });
                        return function() {
                            return a.forEach(function(e) {
                                return e()
                            })
                        }
                    }
                }
            }, e), t)
        }
    },
    "3INx": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return f
        });
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("h3qu")
          , f = {
            greaterThan: "greaterThan",
            greaterThanEqual: "greaterThanEqual",
            contains: "contains"
        }
          , m = function(e) {
            function t() {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).apply(this, arguments))
            }
            return d()(t, e),
            c()(t, [{
                key: "isVersionGreater",
                value: function(e) {
                    return !!e && Object(h.c)(this.version, e) > 0
                }
            }, {
                key: "isVersionGreaterThanEqual",
                value: function(e) {
                    return !!e && Object(h.c)(this.version, e) >= 0
                }
            }, {
                key: "statisfy",
                value: function(e, t, n) {
                    return n === f.greaterThan ? this.platform === h.a.PddAndroid ? this.isVersionGreater(e) : this.isVersionGreater(t) : n === f.greaterThanEqual ? this.platform === h.a.PddAndroid ? this.isVersionGreaterThanEqual(e) : this.isVersionGreaterThanEqual(t) : n === f.contains && (this.platform === h.a.PddAndroid ? e.includes(this.version) : t.includes(this.version))
                }
            }, {
                key: "version",
                get: function() {
                    return Object(h.d)(this.cache, "version", Object(h.e)(this.ua, this.platform))
                }
            }, {
                key: "isNativePlatform",
                get: function() {
                    return this.platform === h.a.PddIOS || this.platform === h.a.PddAndroid
                }
            }, {
                key: "isLiteNativePlatform",
                get: function() {
                    return this.isNativePlatform && this.ua.includes("app_type/lite")
                }
            }, {
                key: "isMecoCore",
                get: function() {
                    return Object(h.d)(this.cache, "isMecoCore", this.isNativePlatform && Object(h.i)(this.ua))
                }
            }]),
            t
        }(n("1/kQ").a);
        t.b = m
    },
    "3OdE": function(e, t, n) {
        "use strict";
        var a = n("Jn+H")
          , r = {
            goodsList: "v2/goods",
            groupOrder: "group_order",
            wtGroupOrder: "virtual_group_order",
            login: "login",
            ipLocation: "region_info",
            lotteryList: "lucky_draw_result",
            categoryGoodsList: "operation",
            categoryGoodsListV2: "v2/operation",
            categoryGoodsListV3: "v3/operation",
            directPaySettings: "api/qogir/payment/agreement/query",
            subjectInfo: "subject",
            rankHotList: "v2/ranklist",
            rankNewList: "v3/newlist",
            goodsListV3: "v3/goods",
            goodsListV4: "v4/goods",
            goodsListV5: "v5/goods",
            homeShow: "home_show",
            userAB: "user/is_ab",
            portalOperations: "home_operations",
            goods: "v5/goods/{0}",
            userEvent: "goods/{0}/user_event",
            localGroup: "goods/{0}/local_group",
            localGroupV2: "v2/goods/{0}/local_group",
            mall: "mall/{0}/info",
            lisbon: "api/lisbon/query_events",
            luckyDraw: "lucky_draw/{0}",
            reviews: "reviews/{0}",
            personalRedpoint: "api/philo/red_dot?query_order=1&query_coupon=1&query_fullback=1",
            queryShowFullback: "api/lisbon/fullback/query_show_fullback",
            queryTodayFullback: "api/lisbon/fullback/query_today_fullback",
            queryFullbackCouponRecord: "api/lisbon/fullback/query_fullback_coupon_record",
            queryMallFullback: "/api/lisbon/fullback/query_today_mall_fullback",
            promotionActivityImages: "carnival_images",
            portalRecommendEntrance: "icon/list",
            portalQuickEntranceAttendance: "api/promotion/show_sign_in_entry",
            subjectsInfo: "subject_collection/{0}",
            economicalBrand: "luxury/list",
            brandGoodsList: "famous_brand/{0}",
            brandInfo: "famous_brand/{0}/brand",
            famousBrand: "famous_brand",
            famousBrandList: "famous_brand/{0}/v2/list",
            freeVoucher: "api/activity/barrett/free_coupon_goods_list",
            timelineShareDomain: "audience/sharable/init",
            qqSubjectGoodsList: "v2/subject/{0}/goods",
            userProfile: "user/profile",
            spikeGoods: "spike/{0}/goods",
            subSubjectSummary: "sub_subject_summary/{0}",
            subSubjectCollection: "sub_subject_collection/{0}",
            groupOrders: "order/group_orders",
            favoriteGoods: "v2/favorite/goods",
            favoriteGoodsV2: "api/zenon/goods/list_v3",
            favoriteMall: "favorite/mall/list",
            footprint: "footprint/goods/listall",
            mylottery: "ordersv2/lucky",
            inviteUserQualification: "meteor/qualified",
            marketMeteorQualified: "api/market/meteor/v2/qualified",
            inviteUserCheck: "meteor/invited",
            couponsAvailable: "query_validity_coupons",
            couponsExpired: "query_expired_and_used_coupons",
            couponsUsedNew: "api/lisbon/query_used_coupons",
            couponsExpiredNew: "api/lisbon/query_expired_coupons",
            couponsExpiredV2: "api/lisbon/query_expired_coupons",
            couponsExpiredV3: "api/lisbon/query_user_expired_coupons",
            order: "order/",
            orders: "ordersv2/",
            orderResult: "ordersv2/search",
            ordersCount: "orders/count",
            goodsExpress: "order/",
            userMe: "user/me",
            addressList: "addresses",
            address: "address/{0}",
            afterSaleList: "after_sales/list",
            afterSaleMarkRead: "after_sales/mark_read",
            couponCheck: "api/asm/coupon/check",
            afterSalesDdetail: "after_sales/detail",
            afterSalesPayType: "after_sales/pay_type",
            actGroupOrder: "api/coldplay/activity/detail"
        }
          , i = n("nx6v")
          , o = n("3Yh8")
          , s = n("EJiy")
          , c = n.n(s)
          , l = n("QbLZ")
          , u = n.n(l)
          , p = {}
          , d = "https://th.yangkeduo.com/t.gif"
          , h = {
            perf: "https://tp.yangkeduo.com/p.gif",
            error: "https://te.yangkeduo.com/e.gif",
            chat_error: "https://te.yangkeduo.com/e.gif",
            real_error: "https://tne.yangkeduo.com/tne.gif",
            ad: "https://ta.yangkeduo.com/t.gif",
            tracking: "https://tldas.yangkeduo.com/e.gif"
        }
          , f = {
            shop: {
                shopID: 2,
                name: "拼多多",
                logo: "https://pinduoduoimg.yangkeduo.com/base/logo.jpg",
                weChatTimelineShareDisabled: !1,
                qqTimelineShareDisabled: !0
            },
            loggingURL: d,
            httpsLoggingURL: d,
            wxAppLoggingURL: "https://wxapp.yangkeduo.com/t.gif",
            qqAppLoggingURL: "https://wxapp.yangkeduo.com/qqt.gif",
            logRoutes: u()({
                download: "https://at.pinduoduo.com/p"
            }, h),
            httpsLogRoutes: u()({}, h),
            cmtURL: "http://cmta.yangkeduo.com/api/ajax",
            httpsCmtURL: "https://cmta.yangkeduo.com/api/ajax",
            pushDomain: "ws://push.yangkeduo.com/",
            chatDomain: "ws://ws.yangkeduo.com/",
            wssDomain: "wss://ws.pinduoduo.com/",
            fileDomain: "http://file.yangkeduo.com/",
            httpsFileDomain: "https://file.yangkeduo.com/",
            qqFollowTip: "感谢关注拼多多",
            AppID: {
                FriendPay: -1,
                WeChat: 2,
                WeChatWAPPay: 20,
                SMS: 5,
                AliPay: 6,
                QQ: 12,
                Weibo: 11,
                AliPayWeb: 9,
                QQConnect: 13,
                QQPublicOld: 27,
                QQPublic: 30,
                ApplePay: 31,
                AliPayDirectDebit: 35,
                WeChatH5Pay: 38,
                HBInstallmentPay: 52,
                UnionPay: 78,
                UnionPayWeb: 79
            },
            ApiKey: {
                WeChat: "wx839691cce7c102bb",
                Weibo: "3907421985",
                QQConnect: "101273489",
                QQPublicOld: "200633114",
                QQPublic: "200675334",
                QQUIN: "1419183687",
                QQPublicTrack: "10000096",
                QQPublicMid: "1316857601",
                BaiduStatistics: "865a6952adbb55a10d86810cdcc6864a"
            },
            RedirectURI: {
                AliPayDirectDebit: "pinduoduoalipays://",
                Weibo: "http://mobile.yangkeduo.com/wboauth_callback.html",
                QQConnect: "http://mobile.yangkeduo.com/qqoauth_callback.html"
            },
            imgShareDomain: "http://m.pin3pin.com/",
            ContactUrl: "http://mp.weixin.qq.com/s?__biz=MzIxNzA1NDEyNQ==&mid=649170962&idx=1&sn=8763710a673d7b76f418a7ae76cff86c#rd",
            ForceContactUrl: "http://mp.weixin.qq.com/s?__biz=MzIxNzA1NDEyNQ==&mid=649170998&idx=1&sn=684606e474788e7f191f6f6c68d0dfe4#rd",
            QQContactUrl: "http://post.mp.qq.com/material/show/31343139313833363837-1472733830-1464276288782813-0.html?_wv=2281701505&v=3&sig=73182fcdc7ed1c0b6aeb3ce78501d00b&_bid=2321",
            thirdLevelLoginPath: "jkr_report.html"
        }
          , m = {
            hutaojie: 1,
            mobile: 2,
            weipin: 3,
            app: 4,
            huabei: 17,
            xibei: 18,
            dongbei: 19,
            huazhong: 21,
            huadong: 22,
            dongnan: 23,
            xinan: 24,
            panduoduo: 25,
            sc: 26,
            hybrid: "hybrid",
            hybridTest: "hybridTest",
            huanan: 40,
            hzsc: 41,
            dnsc: 42,
            dbsc: 43,
            xbsc: 44,
            xnsc: 45,
            hnsc: 46,
            hbsc: 47,
            pddpt: 48,
            m: 49,
            mm: 66,
            mQQ275: 67,
            myqxgs: 68,
            ppolosa: 69,
            dbncyr2: 70,
            wuaijd: 71,
            mobpinduoduo: 72,
            mmpinduoduo: 73,
            njjjsa: 74,
            m2gj234g: 75,
            cbasnd: 76,
            xnafna: 77,
            dasihjf: 78,
            iyrejug: 79,
            imfghngg: 80
        }
          , g = "http://fw.yangkeduo.com/"
          , _ = "https://mobile.yangkeduo.com/";
        p[m.hutaojie] = {},
        p[m.mobile] = {
            domain: "https://mobile.yangkeduo.com/",
            BeiTaiShareDomains: ["http://mobile.pinduoduo.net/"]
        },
        p[m.weipin] = {
            domain: "https://weipin.yangkeduo.com/",
            AppID: {
                WeChat: m.weipin
            },
            ApiKey: {
                WeChat: "wx51e5fe8c95f71b20"
            }
        },
        p[m.huabei] = {
            domain: "https://huabei.yangkeduo.com/",
            AppID: {
                WeChat: m.huabei
            },
            ApiKey: {
                WeChat: "wx4044e9709b7188ea"
            }
        },
        p[m.xibei] = {
            domain: "https://xibei.yangkeduo.com/",
            AppID: {
                WeChat: m.xibei
            },
            ApiKey: {
                WeChat: "wxbc80866520cc300d"
            }
        },
        p[m.dongbei] = {
            domain: "https://dongbei.yangkeduo.com/",
            AppID: {
                WeChat: m.dongbei
            },
            ApiKey: {
                WeChat: "wx27901e8ab752ed35"
            }
        },
        p[m.huazhong] = {
            domain: "https://huazhong.yangkeduo.com/",
            AppID: {
                WeChat: m.huazhong
            },
            ApiKey: {
                WeChat: "wx95c952f67a727090"
            }
        },
        p[m.huadong] = {
            domain: "https://huadong.yangkeduo.com/",
            AppID: {
                WeChat: m.huadong
            },
            ApiKey: {
                WeChat: "wx03908118b84f285a"
            }
        },
        p[m.dongnan] = {
            domain: "https://dongnan.yangkeduo.com/",
            AppID: {
                WeChat: m.dongnan
            },
            ApiKey: {
                WeChat: "wxff2e8dc2762c5b92"
            }
        },
        p[m.xinan] = {
            domain: "https://xinan.yangkeduo.com/",
            AppID: {
                WeChat: m.xinan
            },
            ApiKey: {
                WeChat: "wx20392b0342c8af91"
            }
        },
        p[m.panduoduo] = {},
        p[m.sc] = {
            domain: "https://sc.yangkeduo.com/",
            AppID: {
                WeChat: m.sc
            },
            ApiKey: {
                WeChat: "wx32b0d9cdd390ebf0"
            }
        },
        p[m.app] = {
            domain: "https://app.yangkeduo.com/",
            AppID: {
                WeChat: 4
            },
            ApiKey: {
                WeChat: "wx77d53b84434b9d9a"
            }
        },
        p[m.hybrid] = {
            shareDomain: "https://mobile.yangkeduo.com/",
            AppID: {
                WeChat: 4
            },
            ApiKey: {
                WeChat: "wx77d53b84434b9d9a"
            }
        },
        p[m.hybridTest] = {};
        var v = "http://mp.weixin.qq.com/s?__biz=MzAxMjcyMTkwOA==&mid=401487202&idx=1&sn=37de9db39432edc32e1eb90d885d7a23#rd";
        function S(e, t, n) {
            n && (n.apiV2 && !t.apiDomain && (t.apiDomain = n.apiV2),
            n.apiV2 && !t.apiDomainNew && (t.apiDomainNew = n.apiV2),
            n.apiV3 && !t.apiDomainV3 && (t.apiDomainV3 = n.apiV3));
            var a = t.domain || t.shareDomain || g;
            for (var r in t.shareDomain || (t.shareDomain = a),
            t.shareDomains = {},
            e)
                if (e.hasOwnProperty(r)) {
                    var i = e[r];
                    [e.QQChatSession, e.QQZone].indexOf(i) >= 0 ? t.domain && t.domain.indexOf("m.hutaojie.com") >= 0 ? t.shareDomains[i] = t.shareDomain : t.shareDomains[i] = _ : t.shareDomains[i] = t.shareDomain
                }
            return function() {
                for (var e = {}, t = 0; t < arguments.length; t++)
                    "object" === c()(arguments[t]) && y(e, arguments[t]);
                return e
            }(f, t)
        }
        function y(e, t) {
            for (var n in t)
                if (t.hasOwnProperty(n)) {
                    var a = t[n]
                      , r = void 0 === a ? "undefined" : c()(a);
                    "number" === r || "string" === r || "boolean" === r ? e[n] = a : "object" === r ? (e[n] = e[n] || {},
                    y(e[n], a)) : A(a) && (e[n] = e[n] || [],
                    y(e[n], a))
                }
        }
        function A(e) {
            return "[object Array]" === Object.prototype.toString.call(e)
        }
        p[m.huanan] = {
            shareDomain: "https://huanan.yangkeduo.com/",
            AppID: {
                WeChat: 40
            },
            ApiKey: {
                WeChat: "wxaffd94b821032481"
            },
            ContactUrl: v
        },
        p[m.hzsc] = {
            shareDomain: "https://hzsc.yangkeduo.com/",
            AppID: {
                WeChat: 41
            },
            ApiKey: {
                WeChat: "wx7bca1a27af0a31ed"
            },
            ContactUrl: v
        },
        p[m.dnsc] = {
            shareDomain: "https://dnsc.yangkeduo.com/",
            AppID: {
                WeChat: 42
            },
            ApiKey: {
                WeChat: "wxb79645ae502205d9"
            },
            ContactUrl: v
        },
        p[m.dbsc] = {
            shareDomain: "https://dbsc.yangkeduo.com/",
            AppID: {
                WeChat: 43
            },
            ApiKey: {
                WeChat: "wx01e7a1f91b8c43d3"
            },
            ContactUrl: v
        },
        p[m.xbsc] = {
            shareDomain: "https://xbsc.yangkeduo.com",
            AppID: {
                WeChat: 44
            },
            ApiKey: {
                WeChat: "wxc50a66d9b6d566ed"
            },
            ContactUrl: v
        },
        p[m.xnsc] = {
            shareDomain: "https://xnsc.yangkeduo.com",
            AppID: {
                WeChat: 45
            },
            ApiKey: {
                WeChat: "wx52457b6561fcd804"
            },
            ContactUrl: v
        },
        p[m.hnsc] = {
            shareDomain: "https://hnsc.yangkeduo.com",
            AppID: {
                WeChat: 46
            },
            ApiKey: {
                WeChat: "wx8e75952076e03567"
            },
            ContactUrl: v
        },
        p[m.hbsc] = {
            shareDomain: "https://hbsc.yangkeduo.com",
            AppID: {
                WeChat: 47
            },
            ApiKey: {
                WeChat: "wx7388833e69aafd89"
            },
            ContactUrl: v
        },
        p[m.pddpt] = {
            shareDomain: "https://pddpt.yangkeduo.com",
            AppID: {
                WeChat: 48
            },
            ApiKey: {
                WeChat: "wxe1b0f22089fadce1"
            },
            ContactUrl: v
        },
        p[m.m] = {
            domain: "https://m.ishangtong.com",
            shareDomain: "https://m.ishangtong.com",
            AppID: {
                WeChat: 48
            },
            ApiKey: {
                WeChat: "wxe1b0f22089fadce1"
            },
            ContactUrl: v
        },
        p[m.mm] = {
            shareDomain: "https://mm.ishangtong.com",
            AppID: {
                WeChat: 66
            },
            ApiKey: {
                WeChat: "wxf05b577296a1b6ec"
            },
            ContactUrl: v
        },
        p[m.mQQ275] = {
            shareDomain: "http://m.qq275.com",
            AppID: {
                WeChat: 66
            },
            ApiKey: {
                WeChat: "wxf05b577296a1b6ec"
            },
            ContactUrl: v
        },
        p[m.myqxgs] = {
            domain: "https://m.yiqixiegushi.com",
            shareDomain: "https://m.yiqixiegushi.com",
            AppID: {
                WeChat: 66
            },
            ApiKey: {
                WeChat: "wxf05b577296a1b6ec"
            },
            ContactUrl: v
        },
        p[m.ppolosa] = {
            shareDomain: "https://m.ppolosa.com",
            AppID: {
                WeChat: 53
            },
            ApiKey: {
                WeChat: "wx77dc7ecb31f8753f"
            },
            ContactUrl: v
        },
        p[m.dbncyr2] = {
            shareDomain: "https://m.dbncyr2.com",
            AppID: {
                WeChat: 54
            },
            ApiKey: {
                WeChat: "wxc554da0443f11df6"
            },
            ContactUrl: v
        },
        p[m.wuaijd] = {
            shareDomain: "https://m.wuaijd.com",
            AppID: {
                WeChat: 55
            },
            ApiKey: {
                WeChat: "wx3aaf0d6350efffdd"
            },
            ContactUrl: v
        },
        p[m.mobpinduoduo] = {
            shareDomain: "https://mob.pinduoduo.com",
            AppID: {
                WeChat: 56
            },
            ApiKey: {
                WeChat: "wx1e2715638762a51b"
            },
            ContactUrl: v
        },
        p[m.mmpinduoduo] = {
            shareDomain: "https://mm.pinduoduo.com",
            AppID: {
                WeChat: 57
            },
            ApiKey: {
                WeChat: "wxa19650a24138625a"
            },
            ContactUrl: v
        },
        p[m.njjjsa] = {
            shareDomain: "https://m.njjjsa.com",
            AppID: {
                WeChat: 58
            },
            ApiKey: {
                WeChat: "wx0860041d5083277f"
            },
            ContactUrl: v
        },
        p[m.m2gj234g] = {
            shareDomain: "https://m.2gj234g.com",
            AppID: {
                WeChat: 59
            },
            ApiKey: {
                WeChat: "wx866b03419b5b145d"
            },
            ContactUrl: v
        },
        p[m.cbasnd] = {
            shareDomain: "https://m.cbasnd.com",
            AppID: {
                WeChat: 60
            },
            ApiKey: {
                WeChat: "wxc0ac452b68b390c6"
            },
            ContactUrl: v
        },
        p[m.xnafna] = {
            shareDomain: "https://m.xnafna.com",
            AppID: {
                WeChat: 61
            },
            ApiKey: {
                WeChat: "wx0912208ebefd2129"
            },
            ContactUrl: v
        },
        p[m.dasihjf] = {
            shareDomain: "https://m.dasihjf.com",
            AppID: {
                WeChat: 62
            },
            ApiKey: {
                WeChat: "wxead675b7b2738326"
            },
            ContactUrl: v
        },
        p[m.iyrejug] = {
            shareDomain: "https://m.iyrejug.com",
            AppID: {
                WeChat: 61
            },
            ApiKey: {
                WeChat: "wx0912208ebefd2129"
            },
            ContactUrl: v
        },
        p[m.imfghngg] = {
            shareDomain: "https://m.imfghngg.com",
            AppID: {
                WeChat: 56
            },
            ApiKey: {
                WeChat: "wx1e2715638762a51b"
            },
            ContactUrl: v
        };
        var E = {
            hutaojie: {
                m: "hutaojie",
                app: "apptest"
            },
            yangkeduo: {
                mobile: "mobile",
                app: "app",
                huabei: "huabei",
                xibei: "xibei",
                dongbei: "dongbei",
                xinan: "xinan",
                huazhong: "huazhong",
                dongnan: "dongnan",
                huadong: "huadong",
                panduoduo: "panduoduo",
                sc: "sc",
                huanan: "huanan",
                hzsc: "hzsc",
                dnsc: "dnsc",
                dbsc: "dbsc",
                xbsc: "xbsc",
                xnsc: "xnsc",
                hnsc: "hnsc",
                hbsc: "hbsc",
                pddpt: "pddpt",
                weipin: "weipin"
            },
            ishangtong: {
                m: "m",
                mm: "mm"
            },
            qq275: {
                m: "mQQ275"
            },
            yiqixiegushi: {
                m: "myqxgs"
            },
            ppolosa: {
                m: "ppolosa"
            },
            dbncyr2: {
                m: "dbncyr2"
            },
            wuaijd: {
                m: "wuaijd"
            },
            pinduoduo: {
                mob: "mobpinduoduo",
                mm: "mmpinduoduo"
            },
            njjjsa: {
                m: "njjjsa"
            },
            "2gj234g": {
                m: "m2gj234g"
            },
            cbasnd: {
                m: "cbasnd"
            },
            xnafna: {
                m: "xnafna"
            },
            dasihjf: {
                m: "dasihjf"
            },
            iyrejug: {
                m: "iyrejug"
            },
            imfghngg: {
                m: "imfghngg"
            }
        };
        var C = function(e) {
            var t = void 0
              , n = function(e) {
                var t = {
                    hostName: e || "",
                    hasThirdLevelDomain: !1
                };
                if (!e)
                    return t.hostName = ".",
                    t;
                var n = ["m.ishangtong.com", "m.yiqixiegushi.com", "m.hutaojie.com"]
                  , a = e.split(".")
                  , r = a.length;
                if (r <= 3)
                    return t;
                for (var i = a[r - 2], o = 0; o < n.length; o++) {
                    var s = n[o];
                    if (s.indexOf(i) > 0)
                        return t.hostName = s,
                        t.hasThirdLevelDomain = !0,
                        t
                }
                return t
            }((e = e || {}).hostName)
              , a = n.hostName || "."
              , r = a.split(".");
            if (e.isModuleVersion) {
                var i = "undefined" != typeof window ? location.href.indexOf("hutaojie") >= 0 : a.indexOf("hutaojie") >= 0;
                t = p[i ? m.hybridTest : m.hybrid]
            } else
                r.length >= 2 && E[r[1]] && (t = p[m[E[r[1]][r[0]]]]);
            return t || (t = p[m.mobile]),
            t.hasThirdLevelDomain = n.hasThirdLevelDomain || !1,
            S(e.shareType, t, e.defaultApiDomains)
        }
          , b = {
            defaultApiDomains: {}
        }
          , I = b.defaultApiDomains.apiV2
          , T = b.defaultApiDomains.apiV3
          , w = "http://apiv5.yangkeduo.com/"
          , N = void 0;
        "undefined" != typeof window && (I = "http://apiv3.yangkeduo.com/",
        window.location && "https:" === window.location.protocol && (N = !0,
        I = "https://api.pinduoduo.com/",
        w = "https://apiv5.yangkeduo.com/"));
        t.a = {
            get: function(e, t) {
                t || (t = "undefined" != typeof window && (window.navigator.userAgent || window.navigator.vendor || window.opera) || "");
                var n = C({
                    isModuleVersion: !!t && !(!t.match(/phh_ios_version/i) && !t.match(/phh_android_version/i)),
                    hostName: e,
                    shareType: a.a,
                    defaultApiDomains: {
                        apiV2: I,
                        apiV3: T
                    }
                });
                return n.api = r,
                n.shareType = i.a.ShareType,
                n.apiDomainV5 = w,
                (window.isUseHttps || N) && (n.apiDomain = n.apiHttpsDomain || "https://api.pinduoduo.com/",
                n.chatDomain = n.wssDomain || n.chatDomain,
                n.cmtURL = n.httpsCmtURL || n.cmtURL),
                n
            },
            constant: i.a,
            error: o.a,
            shareType: i.a.ShareType
        }
    },
    "3Yh8": function(e, t, n) {
        "use strict";
        var a = n("GQeE")
          , r = n.n(a)
          , i = function(e) {
            var t = {};
            return r()(e).forEach(function(n) {
                t[n] = {
                    code: n,
                    message: e[n]
                }
            }),
            t
        }({
            1101: "手机网络繁忙，请稍后再试",
            30400: "没有安装QQ客户端",
            40000: "错误的请求地址或方法",
            40001: "登录已过期，请重新登录",
            40002: "手机网络繁忙，请稍后再试",
            40003: "错误的请求参数",
            40004: "微信登录失败",
            40005: "请求还在处理中",
            40006: "手机登录验证码错误",
            40100: "暂未开通该开放平台",
            40015: "验证码重复请求",
            40016: "验证码超出当天限制",
            40017: "今日可发送次数已达上限",
            40018: "验证码填写错误",
            40019: "验证码填写超时",
            40020: "登录失败",
            40031: "微信登录失败!",
            40032: "QQ登录失败!",
            40033: "登录重试失败，请稍后再试",
            43058: "",
            41001: "商品不存在",
            41002: "商品已下架",
            41003: "商品已售罄",
            41004: "商品不在同一商店",
            41005: "该商品当前不在抽奖活动时间",
            41006: "商品不在可售区域",
            41101: "抽奖活动暂不支持单独购买",
            41102: "卡券可使用的时间已过期，请选购其他商品",
            42001: "拼单已满",
            42002: "该拼单不存在",
            42003: "拼单已过期",
            42004: "您购买此商品次数达到上限，去看看其他商品吧~",
            42005: "该商品开团数已达上限",
            42006: "拼单已满",
            42007: "此拼单已满，正在发起新拼单...",
            42501: "订单已成团，暂不支持修改收货地址，请与商家客服联系",
            42502: "该订单已拼单成功，请刷新页面",
            43001: "用户不存在",
            43002: "地址错误",
            43004: "身份证号不存在",
            43005: "姓名和身份证号不一致",
            43006: "对不起，您无法获取或更新身份证号",
            43007: "对不起，您已用完当前最大验证次数，请24小时后再试",
            43008: "姓名和身份证不匹配，请重新认证",
            43009: "您今日认证过于频繁，请明天再试",
            43010: "该地址已存在",
            43011: "该地址无法导入",
            43013: "一小时内不能重复提交",
            43015: "只允许微信用户够买",
            43016: "创建地址失败",
            43017: "最多只能添加100个收货地址哦~",
            43098: "您在店铺没有拼单成功记录，请勿发红包！拼多多不支持通过发红包购买商品！",
            43099: "该商品仅限新用户购买一件哦~",
            44001: "优惠券不存在",
            44002: "优惠券已使用",
            44003: "优惠券没有达到最小使用金额",
            44004: "优惠券已过期",
            44005: "优惠券不属于用户",
            44006: "优惠券已废弃",
            44007: "优惠券暂未到使用时间",
            44008: "优惠券不能在该分类使用",
            44010: "优惠券已经抢完了，下次早点来哦",
            44011: "您已经领过该优惠券",
            44012: "优惠券领取失败",
            44015: "不是团长不能使用团长免单优惠券",
            44016: "优惠券批次不存在",
            44020: "正在处理中，请稍后再试！",
            44026: "该券太火爆，全部已被领完",
            44027: "活动已结束！",
            44033: "优惠券使用失败",
            44035: "批次类型错误",
            44036: "团免券已被领完",
            44037: "用户已达团免券日领取上限",
            44038: "您已领取该券",
            44039: "未找到符合条件的团免券批次",
            44041: "领取失败",
            44042: "领取链接已失效，下次早点哦",
            44043: "不符合领取条件哦",
            44044: "该优惠券活动不存在",
            44045: "不在活动时间",
            44046: "只有无订单的新用户可领取哦",
            44047: "红包券数量不够",
            44061: "多件优惠活动结束",
            44063: "多件优惠已经享受过了",
            44064: "多件优惠活动暂未开始",
            44065: "多件优惠活动暂未开始",
            44066: "多件优惠活动结束",
            44067: "商家券和多件优惠活动不能同时使用",
            44072: "分享码已过期",
            44073: "免拼卡不足",
            44076: "不符合免拼卡的使用条件",
            44090: "商品活动未开始",
            44091: "商品活动已结束",
            44092: "商品活动不存在",
            44093: "活动商品已售罄",
            44095: "商品活动已结束",
            44096: "商品活动不存在",
            44097: "您购买的该活动商品数量已达上限",
            44098: "商品订单已创建",
            44099: "商品活动有误",
            44100: "您未获取抢购资格，不可购买该商品",
            44200: "已达红包使用数量上限",
            44201: "每满{0}元可用{1}个红包",
            45001: "订单不存在",
            45002: "订单不属于该用户",
            45003: "订单不能取消",
            45004: "订单商品不一致",
            45005: "订单已经收货",
            45006: "订单还未发货",
            45007: "海淘订单没有提交身份证",
            45008: "订单已支付",
            45009: "支付繁忙，请重试",
            45010: "订单正在支付中",
            45012: "手机充值号码为空",
            45013: "手机充值号码不支持",
            45014: "手机充值商品不存在",
            45015: "确认收货失败",
            45023: "正在处理您的退款/售后申诉，无法主动确认收货",
            45026: "超过购买商品限制",
            45030: "订单正在处理中，请刷新页面",
            45031: "单次购买金额不得高于9.5万元",
            45033: "超过每个手机号码购买次数限制",
            45034: "抱歉，秒杀尚未开始，请稍候",
            45035: "该商品为App新人专享秒杀，非首次下载App24小时内的用户无法发起拼单",
            45036: "每名用户只能购买一次哦",
            45037: "你的当前登录帐号有些风险哦，建议先直接去充值吧",
            45038: "包月套餐订单购买免密校验失败",
            45039: "包月套餐功能升级中，当前只支持微信帐号登录的用户哦",
            45040: "限购商品暂时无法购买哦～",
            45041: "本次活动期间已抢到过一张神券，不能再抢了~",
            45042: "手机网络繁忙，请稍后再试",
            45043: "该类型商品本次活动期间您已抢过，不能再抢了~",
            45044: "您好，该商品仅可购买一次哦~",
            45045: "该商品仅能在拼多多App中购买！",
            45046: "该商品仅允许微信登录用户购买！",
            45047: "超过该商品每次购买件数限制",
            45050: "您已经在本场下过单了，去看看其他商品吧~",
            45051: "已购买过此类优惠商品，看看其他商品吧",
            45052: "您最近购买此商品次数达到上限，去看看其他商品吧~",
            45053: "手机网络繁忙，请稍后再试",
            45054: "需验证码校验！",
            45055: "手机网络繁忙，请稍后再试",
            45104: "不是定金类型订单",
            45105: "订单已取消",
            45106: "订单已确认",
            45107: "定金未成团",
            45206: "创建订单存在风险",
            45207: "创建订单验证码非法",
            45208: "价格有变动，请返回上一页查看",
            45209: "请更换支付方式，花呗分期暂不可用",
            45210: "手机网络繁忙，请稍后再试",
            45301: "店铺补差价金额达到上限！",
            45320: "未获取活动资格！",
            45321: "该活动必须是微信APP用户参加！",
            45322: "该活动同一用户不可重复参加！",
            45323: "该活动同一设备不可重复参加！",
            45324: "该活动用户微信置信度较低！",
            45325: "非APP新用户",
            45326: "手机网络繁忙，请稍后再试",
            45327: "账户存在风险，无法下单",
            45402: "该商品秒杀活动已结束",
            45403: "该商品免单活动已结束",
            45404: "该商品买二送一活动已结束",
            45405: "该商品秒杀活动已结束",
            45406: "该活动已结束",
            45407: "该活动已结束",
            45110: "未到尾款支付时间",
            45111: "超过尾款支付时间",
            45112: "未到定金支付时间",
            45113: "超过定金支付时间",
            45412: "该商品多件优惠活动已结束",
            45413: "该商品限时免单活动已结",
            45416: "该商品优惠活动已结束",
            45417: "该活动已结束",
            45418: "该优惠商品已被抢空",
            45420: "该活动已结束",
            45422: "该活动已结束",
            45423: "该活动已结束",
            45424: "该包月活动已结束",
            45425: "您向商家补的差价已经超过上限",
            45428: "该商品属于活动商品，无法正常购买",
            45429: "该地区暂时无货",
            45450: "此海淘商品仅支持微信支付",
            45500: "商品信息和充值号码不匹配",
            45501: "新地址暂不支持，请重新选择",
            45511: "您不是专属用户，不能以特惠价开团哦~",
            45514: "库存不足",
            45515: "低于最低起售件数",
            45516: "该商品有更低价的优惠活动，请刷新购买",
            46001: "团订单不存在",
            46002: "无法重复参团",
            46012: "商品售罄，免拼失败，拼单到期后将退款",
            46013: "秒杀活动结束，免拼失败，拼单到期后将退款",
            46014: "插队拼单已满",
            47003: "限量件数已被抢光，请重新选购",
            47101: "支付失败，限时折扣活动已结束",
            47102: "支付失败，限量折扣活动已结束，请重新购买",
            47010: "折扣活动检查失败",
            47011: "限时折扣活动已经使用",
            47012: "限时折扣活动未开启",
            47013: "限时折扣活动未到开始时间",
            47014: "限时折扣活动已经结束",
            47015: "商家券和限时折扣活动不能同时使用",
            47030: "已经催过了，正在尽快发货",
            47031: "催发货请求异常，请稍后重试",
            48001: "图片格式错误",
            48002: "图片大小超过限制",
            49001: "商品不存在",
            50000: "当前访问人数较多，请稍后再试",
            50001: "今天票数已用完，明天再来吧",
            50002: "当前有未完成的团",
            80001: "投票活动已结束",
            60000: "",
            60001: "该团已经结束",
            60002: "确认收货失败",
            60003: "参数错误",
            60004: "您已退款成功，无须确认收货",
            60005: "用户拒绝",
            60006: "用户取消",
            60007: "确认收货失败，请稍后重试",
            60100: "未安装微信客户端",
            60110: "未安装微博客户端",
            60120: "未安装手机QQ",
            60200: "录制失败",
            60201: "录音没有权限",
            60205: "录音时间过短",
            60210: "上传失败",
            60220: "播放失败",
            71001: "获取售后列表失败",
            71002: "申请售后失败",
            71003: "获取售后单详情失败",
            71004: "售后单添加售后信息失败",
            71005: "售后单修改失败",
            71006: "撤销售后失败",
            71007: "售后单用户确认发货失败",
            71008: "售后单重新申请失败",
            71009: "售后单申请平台介入失败",
            71010: "钱款去向查询失败",
            71011: "留言标记失败",
            71012: "售后用户待处理未读数量获取失败",
            71013: "售后未读留言数目获取失败",
            71014: "获取付款类型失败",
            71015: "获取售后原因失败",
            71016: "获取我要发货列表失败",
            71017: "获取是否使用平台优惠券失败",
            71018: "售后单用户确认完成失败",
            71019: "获取小额打款详情失败",
            71020: "填写账户信息失败",
            450130: "商品信息和充值号码不匹配",
            450131: "该商品每个号码每月限充一次",
            530001: "团不存在",
            530002: "团已失效",
            530003: "团已满",
            530004: "助力单不存在",
            530005: "不支持该支付方式",
            530006: "助力单已支付",
            530007: "助力单已退款",
            530008: "不在活动时间",
            530009: "您已经拿过该商品了，不要贪心哦",
            530010: "已达到今日帮忙付款次数上限，明日再来吧",
            530011: "已达到今日帮助该好友次数上限，明日再来吧~",
            530012: "已经达到帮助该好友支付次数上限，赶紧去帮助其他人吧~",
            530013: "不符合免费帮忙条件",
            530014: "您不是拼多多App新人，不能开团哦",
            144073: "您没有免拼卡，请返回重新下单",
            144076: "不符合免拼卡的使用条件",
            144078: "请求失败，请重新发起支付",
            152001: "限量折扣活动已经使用",
            152002: "限量折扣活动未开启",
            152003: "限量折扣活动未到开始时间",
            152004: "限量折扣活动已经结束",
            152005: "商家券和限量折扣活动不能同时使用",
            152006: "限量件数已被抢光，请重新选购",
            152010: "已达到该商品活动期内的最多购买件数，不能再抢了～",
            3000001: "充值失败，请稍后重试",
            3000002: "话费充值失败，请稍后重试",
            3000003: "话费充值下单失败，请稍后重试",
            400001: "微信零钱不足，且未绑定银行卡，请绑定银行卡再试，或邀请好友代付",
            400002: "银行卡余额不足，请绑定其他银行卡再试，或邀请好友代付",
            400003: "银行卡预留手机号不符，请核对后再试，或邀请好友代付",
            400004: "银行卡已失效，请核对后再试，或邀请好友代付",
            400005: "银行拒绝交易，请核对后再试，或邀请好友代付",
            400099: "支付未完成，请更换支付方式",
            4000004: "手机网络繁忙，请稍后再试",
            4000005: "手机网络繁忙，请稍后再试",
            4000006: "",
            20504101: "团订单不存在",
            20504005: "手机网络繁忙，请稍后再试",
            12960005: "商品不存在",
            12960006: "活动未开始",
            12960007: "商品已售罄",
            12960008: "拼单人数已满",
            12960009: "只有App新人才能参团哦",
            12960010: "帐号信息异常",
            12960012: "该商品一次只能购买1件哦",
            12960014: "请使用微信登录再下单",
            12960016: "你已经开过团了，请勿重复开团",
            12960017: "今日开团次数已用完，明天再来吧",
            12960018: "今日参团次数已用完，明天再来吧",
            12960019: "该商品你今日已经参过团了"
        });
        t.a = {
            AuthenticationFailed: i[40001],
            APIServiceBusy: i[40002],
            GraphicalCodeForPhoneCode: i[40017],
            LoginFailed: i[40020],
            NeedAuthenticationLogin: i[43058],
            ItemRemoved: i[41002],
            OutOfStock: i[41003],
            NotInLuckyTime: i[41005],
            AddressUnreachable: i[41006],
            NoCouponLeft: i[44010],
            CouponTaken: i[44011],
            CouponTakeFailed: i[44012],
            CouponTakenOut: i[44026],
            PersonalInfoNoID: i[45007],
            OrderPayed: i[45008],
            NeedVerfication: i[45054],
            GroupInvalid: i[46001],
            GroupFailed: i[42003],
            OverBuyLimit: i[42004],
            GroupOverflow: i[42005],
            GroupAutoOpenFailed: i[42006],
            GroupAutoOpenSuccess: i[42007],
            IDCardEmpty: i[43004],
            NoNameIDBefore: i[43006],
            IDCardFake: i[43008],
            IDCardFailTooMuch: i[43009],
            InsufficientCoupon: i[44047],
            AvailableCouponsPerUnit: i[44201],
            NoSuchOrder: i[45001],
            PrepayBusy: i[45009],
            OrderPaying: i[45010],
            PaymentDisabled: i[45210],
            SpikeComing: i[45034],
            OrderPayRisk: i[45206],
            OrderPayVerificationInvalid: i[45207],
            OrderAlreadyUrged: i[47030],
            OrderUrgeError: i[47031],
            NativeNormalError: i[6e4],
            NativeParamsError: i[60003],
            NativeUserRefuse: i[60005],
            NativeUserCancel: i[60006],
            NativeAudioRecordFailed: i[60200],
            NativeAudioRecordUndetermined: i[60201],
            NativeAudioTooShort: i[60205],
            NativeAudioUploadFailed: i[60210],
            NativeAudioPlayFailed: i[60220],
            SuccessiveMobileFeeOnlyOnce: i[45036],
            SuccessiveMobileFeeRisk: i[45037],
            SuccessiveMobileFeeUnsigned: i[45038],
            SuccessiveMobileFeeOnlyWechat: i[45039],
            OverBuyVirtualGoodsLimit: i[45033],
            AvailableActivityChanged: i[45516],
            GroupCompleted: i[42001],
            InvalidAddress: i[43002],
            CouponDailyLimit: i[44037],
            CouponBatchLimit: i[44038],
            CouponTokenInvalid: i[44041],
            CouponTokenExpired: i[44042],
            CouponPushNotIn: i[44043],
            CouponActivityAbsent: i[44044],
            MultiplyDiscountPause: i[44064],
            MultiplyDiscountEnd: i[44066],
            CouponMaxNumReached: i[44200],
            HistoryGroupOpenFailed: i[46014],
            GoodsNotExist: i[49001],
            NativePaymentCancel: i[60006],
            WithoutWeChatClient: i[60100],
            QQPayFailed: i[60120],
            OrderLimitedSalesEnd: i[152004],
            OrderLimitedSalesOut: i[152006],
            PayLimitedSalesEnd: i[47102],
            PayLimitedSalesOut: i[47003],
            ServerBusy: i[4000004],
            OrderSpikeMsgError: i[4000006],
            WxDirectPayWxBalanceError: i[400001],
            WxDirectPayCardBalanceError: i[400002],
            WxDirectPayTelephoneError: i[400003],
            WxDirectPayCardInvalidError: i[400004],
            WxDirectPayRefusedError: i[400005],
            WxDirectPayUnknownError: i[400099],
            ACT_GROUP_NOT_EXISTS: i[530001],
            ACT_GROUP_FAILED: i[530002],
            ACT_GROUP_SUCCESS: i[530003],
            ACT_RECORD_NOT_EXISTS: i[530004],
            PAY_CHANNEL_NOT_SUPPORT: i[530005],
            ACT_RECORD_PAID: i[530006],
            ACT_RECORD_REFUND: i[530007],
            ASSIST_FOR_ONE_DAILY_LIMIT: i[530011],
            ASSIST_FOR_ONE_LIMIT: i[530012],
            getMsgFromCode: function(e) {
                var t = i[e];
                return t ? t.message : ""
            }
        }
    },
    "3y2h": function(e, t, n) {
        "use strict";
        var a = n("q1tI")
          , r = n.n(a)
          , i = n("QbLZ")
          , o = n.n(i)
          , s = n("jo6Y")
          , c = n.n(s)
          , l = n("17x9")
          , u = n.n(l)
          , p = n("TSYQ")
          , d = n.n(p)
          , h = n("510F")
          , f = n("RuNl")
          , m = n.n(f)
          , g = "https://pinduoduoimg.yangkeduo.com/core-ui/spinner.png";
        function _(e) {
            var t = e.className
              , n = e.theme
              , a = e.children
              , i = c()(e, ["className", "theme", "children"]);
            return r.a.createElement("div", o()({}, i, {
                className: d()(t, n.spinner, a && n.hasContent)
            }), r.a.createElement("img", {
                src: g,
                className: n.img
            }), a)
        }
        _.propTypes = {
            theme: u.a.shape({
                spinner: u.a.string,
                img: u.a.string,
                hasContent: u.a.string
            })
        };
        var v = Object(h.a)("cui-spinner", m.a)(_)
          , S = n("SJUw")
          , y = n.n(S)
          , A = n("2b+V")
          , E = n("19Zw");
        function C() {
            Object(E.b)() ? function(e) {
                var t = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).hideBg ? {} : {
                    loading_style: "2",
                    message: e
                };
                y.a.callNative("JSUIControl", "showLoading", t)
            }
            .apply(void 0, arguments) : function(e) {
                var t = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).hideBg
                  , n = t ? {
                    backgroundColor: "transparent"
                } : {};
                Object(A.a)(r.a.createElement(v, {
                    style: n
                }, t ? "" : e), Object(E.a)())
            }
            .apply(void 0, arguments)
        }
        n.d(t, "a", function() {
            return C
        })
    },
    "3yit": function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e, t = this;
                    this.props.title && (e = f.a.createElement("p", {
                        className: "title"
                    }, this.props.title));
                    var n = [];
                    return this.props.desc && this.props.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("p", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill"
                    }, f.a.createElement("div", {
                        id: "confirm-app-download",
                        className: "confirm-app-download-v2"
                    }, f.a.createElement("div", {
                        className: "detail"
                    }, e, n, f.a.createElement("div", {
                        className: "buttons"
                    }, f.a.createElement("div", {
                        className: "cancel-button",
                        onClick: function(e) {
                            t.clickCancel(e)
                        }
                    }, this.props.cancel), f.a.createElement("div", {
                        className: "confirm-button",
                        onClick: function(e) {
                            t.clickConfirm(e)
                        }
                    }, this.props.confirm)))))
                }
            }]),
            t
        }(n("+zrp").a);
        m.defaultProps = {
            desc: ["你还未安装拼多多App，是否前往拼多多App分享这个团？"],
            confirm: "前往安装",
            cancel: "取消"
        },
        t.default = m
    },
    "41y+": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return b
        });
        var a = n("/f1G")
          , r = n.n(a)
          , i = n("GQeE")
          , o = n.n(i)
          , s = n("QbLZ")
          , c = n.n(s)
          , l = n("jo6Y")
          , u = n.n(l)
          , p = n("q1tI")
          , d = n.n(p)
          , h = n("7xme")
          , f = n("i8i4")
          , m = n.n(f)
          , g = n("okNM")
          , _ = n("2vnA")
          , v = n("Pn5d")
          , S = n("uf4C")
          , y = n("3OsT")
          , A = n.n(y)
          , E = function() {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++)
                t[n] = arguments[n];
            var a = t.map(function(e) {
                return e._insertCss()
            });
            return function() {
                return a.forEach(function(e) {
                    return e()
                })
            }
        }
          , C = {
            forceWKWebviewBackRefresh: !0,
            useStrict: !1
        };
        function b(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
              , n = t.useStrict
              , a = void 0 === n ? C.useStrict : n
              , i = t.forceWKWebviewBackRefresh
              , s = void 0 === i ? C.forceWKWebviewBackRefresh : i
              , l = u()(t, ["useStrict", "forceWKWebviewBackRefresh"]);
            a && (_.useStrict ? Object(_.useStrict)(!0) : Object(_.configure)({
                enforceActions: !0
            })),
            h.a.prepare(c()({
                requireLogin: e.appConfig.requireLogin,
                shareInfo: {
                    disableShare: !0
                }
            }, l), function() {
                return function(e) {
                    var t = e.createStores()
                      , n = Object(S.b)();
                    o()(t).forEach(function(e) {
                        return t[e].fromJS((window.rawData || {})[e], {
                            pageId: n
                        })
                    }),
                    0;
                    m.a.hydrate(d.a.createElement(A.a.Provider, {
                        value: {
                            insertCss: E
                        }
                    }, d.a.createElement(g.b, t, d.a.createElement(e, {
                        stores: r()(t),
                        pageInfo: {
                            pageId: n
                        }
                    }))), document.getElementById("main"))
                }(e)
            }),
            s && v.a.isWKWebView && window.addEventListener("pageshow", function(e) {
                e.persisted && location.reload()
            }),
            document.body.addEventListener("touchstart", function() {})
        }
    },
    "4Agm": function(e, t) {
        e.exports = '<div class="pin-toast-container">\r\n    <div class="pin-toast"></div>\r\n</div>\r\n'
    },
    "510F": function(e, t, n) {
        "use strict";
        var a = n("KFxo")
          , r = n("w0OR");
        t.a = function(e, t) {
            return function(n) {
                var i = Object(r.themr)(e, t)(n);
                return a(t)(i)
            }
        }
    },
    "6qKh": function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("q1tI")
          , r = n.n(a)
          , i = n("i8i4")
          , o = n.n(i)
          , s = n("b5fu")
          , c = n("3OdE").a.constant.PromptType
          , l = {};
        l[c.Default] = n("K4Ed").default,
        "undefined" != typeof window && n("cz+l");
        var u = null;
        t.default = function() {
            var e = {}
              , t = function(t, n) {
                var a = l[t.type];
                if (e[n] || !a)
                    u.show();
                else {
                    var i = document.createElement("DIV");
                    document.body.appendChild(i),
                    u = o.a.render(r.a.createElement(a, {
                        opts: t.options,
                        confirmCallback: t.confirmCallback,
                        cancelCallback: t.cancelCallback,
                        hideCallback: t.hideCallback
                    }), i),
                    e[n] = !0
                }
            };
            return {
                load: function(e) {
                    if (l[(e = e || {}).type]) {
                        var n = "js-prompt" + e.type;
                        e.isUnique || (n += Date.now());
                        var a = function() {
                            t(e, n),
                            e.options && s.a.call(e.options.showCallback)
                        };
                        e.options.delayLoad ? e.options.delayLoad(a, n) : a()
                    }
                },
                show: t,
                hide: function() {}
            }
        }()
    },
    "7xme": function(e, t, n) {
        "use strict";
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("P2sY")
          , o = n.n(i)
          , s = n("xnWZ")
          , c = n("tWR7")
          , l = n("ii9O")
          , u = n("b5fu")
          , p = n("ouH+")
          , d = n("Fcpp")
          , h = n("uf4C")
          , f = n("MpJ2")
          , m = n("qiMe")
          , g = n("IgcI")
          , _ = n("u/J7")
          , v = n("qAYV")
          , S = n("SJUw")
          , y = n.n(S)
          , A = n("3OdE")
          , E = A.a.get(location.host)
          , C = {
            changeTitleWithPararms: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = e.title || E.shop.name + "商城";
                if (document.title = t,
                s.b.isNativePlatform() && s.b.isModuleVersion)
                    y.a.callNative("JSUIControl", "setTitle", o()({}, e, {
                        title: t
                    }));
                else if (s.b.isEmbeddedBrowser()) {
                    var n = document.createElement("iframe");
                    n.setAttribute("src", "/favicon.ico"),
                    n.style.display = "none",
                    n.onload = function() {
                        setTimeout(function() {
                            document.body.removeChild(n)
                        }, 0)
                    }
                    ,
                    document.body.appendChild(n)
                }
            },
            changeTitle: function(e) {
                this.changeTitleWithPararms({
                    title: e
                })
            }
        }
          , b = n("gDS+")
          , I = n.n(b)
          , T = n("/O6k")
          , w = n("q1tI")
          , N = n.n(w)
          , k = n("i8i4")
          , R = n.n(k)
          , P = n("u16y")
          , D = {
            Default: "base/qrcode/v2/force_contact_touch_code_{0}.png",
            Resubscribe: "base/qrcode/v2/re_force_contact_touch_code_{0}.png",
            GroupBanner: "http://pddmaimg.pinduoduo.com/prod/2017-11-06/e087e969-eff7-4858-b0f2-5d6d6d0f9bb5.png",
            LuckyDraw: "base/qrcode/v2/ld_force_contact_touch_code_{0}.png",
            FreeTrial: "base/qrcode/v2/ft_force_contact_touch_code_{0}.png",
            NewUserGroup: "base/qrcode/v2/nb_force_contact_touch_code_{0}.png",
            CapitalGift: "base/qrcode/v2/cg_force_contact_touch_code_{0}.png",
            ABAlert: "base/qrcode/v2/ab_force_contact_touch_code_{0}.png",
            GZH: "base/qrcode/v2/gzh_force_contact_touch_code_{0}.png",
            LuckyWheel: "base/qrcode/v2/lw_force_contact_touch_code_{0}.png",
            GPAlert: "base/qrcode/v2/gp_force_contact_touch_code_{0}.png",
            SMAlert: "base/qrcode/v2/sm_force_contact_touch_code_2.png",
            PPAlert: "base/qrcode/v2/pp_force_contact_touch_code_{0}.png",
            PortalSubscribeTopBanner: "base/qrcode/stb/portal_force_contact_touch_code_{0}.png",
            GoodsSubscribeTopBanner: "base/qrcode/stb/goods_force_contact_touch_code_{0}.png",
            NewYearSubscribeTopBanner: "base/qrcode/stb/new_year_force_contact_touch_code_{0}.png",
            CouponShareSubscribeTopBanner: "base/qrcode/stb/coupon_share_force_contact_touch_code_{0}.png",
            BirthpetJoinGame: "base/qrcode/birthpet/fc_join_game_{0}.png",
            BirthpetShareCard: "base/qrcode/birthpet/fc_share_card_{0}.png",
            GroupShareForceContact: "http://pddmaimg.pinduoduo.com/prod/2017-11-06/d9a1a301-678a-491f-a4e0-b6c0d4eb4fe2.png",
            ReceiveRedPacket: "base/qrcode/v2/receive_red_packet_touch_code_{0}.png",
            FreeGroupForceContact: "base/qrcode/v2/help_free_group.png"
        }
          , L = {
            Default: "为了接收发货通知，请先关注{0}",
            LuckyWheel: "为了接收中奖通知，请先关注{0}",
            Portal: "关注{0}，尽享特价优惠"
        }
          , O = n("fhzG")
          , M = n.n(O);
        n("UUTy");
        var U = D
          , W = L
          , x = A.a.constant
          , G = A.a.get(location.host)
          , B = M()({
            getInitialState: function() {
                return {
                    style: {
                        display: ""
                    },
                    imgUrl: "",
                    shopName: G.shop.name,
                    userId: "",
                    html: function() {}
                }
            },
            getDefaultProps: function() {
                return {
                    type: "",
                    eventType: "",
                    pageName: "",
                    abTest: !1,
                    abTestForceContactSubTitle: !1
                }
            },
            componentWillMount: function() {
                var e = this.props
                  , t = P.a.getCDNImgURL(u.a.format(U.Default, G.AppID.WeChat + ""))
                  , n = parseInt(e.eventType, 10) || 0;
                e.type === x.QRCodeType.SMAlert ? t = e.smAlertUrl || P.a.getCDNImgURL(U.SMAlert) : e.qrCodeUrl ? t = e.qrCodeUrl : s.b.isWeChatPlatform() && 2 === G.AppID.WeChat ? e.type === x.QRCodeType.Resubscribe ? (t = u.a.format(U.Resubscribe, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.GroupBanner ? t = U.GroupBanner : e.type === x.QRCodeType.ABAlert ? (t = u.a.format(U.ABAlert, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.NewUserGroup ? (t = u.a.format(U.NewUserGroup, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.AfterpayAlert ? (t = u.a.format(U.ABAlert, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.GPAlert ? (t = u.a.format(U.GPAlert, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.PPAlert ? (t = u.a.format(U.PPAlert, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : e.type === x.QRCodeType.GroupShareForceContact ? t = U.GroupShareForceContact : [x.QRCodeType.PortalSubscribeTopBanner, x.QRCodeType.GoodsSubscribeTopBanner, x.QRCodeType.NewYearSubscribeTopBanner, x.QRCodeType.CouponShareSubscribeTopBanner].indexOf(e.type) >= 0 ? (t = u.a.format(U[e.type], G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : n === x.EVENT_TYPE.LUCKY_DRAW ? (t = u.a.format(U.LuckyDraw, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : n === x.EVENT_TYPE.FREE_TRIAL ? (t = u.a.format(U.FreeTrial, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : [x.EVENT_TYPE.CAPITAL_GIFT, x.EVENT_TYPE.CAPITAL_GIFT_LOTTERY].indexOf(n) >= 0 && (t = u.a.format(U.CapitalGift, G.AppID.WeChat + ""),
                t = P.a.getCDNImgURL(t)) : s.b.isQQPlatform() && (t = u.a.format(U.Default, G.AppID.QQPublic + ""),
                t = P.a.getCDNImgURL(t)),
                s.b.isWeChatPlatform() && (e.type === x.QRCodeType.GroupBanner ? t = U.GroupBanner : e.type === x.QRCodeType.GroupShareForceContact ? t = U.GroupShareForceContact : e.type === x.QRCodeType.FreeGroupForceContact && (t = P.a.getCDNImgURL(U.FreeGroupForceContact))),
                this.setState({
                    imgUrl: t,
                    userId: u.a.getSelfUID()
                })
            },
            hide: function() {
                g.default.enableScroll(),
                this.props.closeCallback && u.a.call(this.props.closeCallback),
                this.setState({
                    style: {
                        display: "none"
                    }
                })
            },
            forwardDownloadAPP: function() {
                l.a.forward("download.html?" + c.a.buildQuery({
                    src: "weixin",
                    campaign: "gzh",
                    cid: "after_pay_force_contact"
                }))
            },
            showTemplate: function() {
                var e = this.props.pageName
                  , t = this.props.eventType
                  , n = (this.props.abTest,
                t === x.EventType.FreeTrial || x.EventType.Lottery,
                this.props.abTestForceContactSubTitle,
                this.props.type)
                  , a = this.state
                  , r = n === x.QRCodeType.PPAlert
                  , i = r || n === x.QRCodeType.GroupShareForceContact
                  , o = u.a.format(W[r ? "Portal" : "Default"], G.shop.name)
                  , s = r ? "长按指纹" : "请长按此处指纹"
                  , c = "长按指纹识别二维码, 关注" + G.shop.name
                  , l = N.a.createElement("p", {
                    className: "force-contact-desc"
                }, "关注后继续购买, 才能接收发货通知")
                  , p = N.a.createElement("div", {
                    className: "force-contact-main",
                    style: a.style
                }, N.a.createElement("p", {
                    className: "user-id"
                }, a.userId), N.a.createElement("div", {
                    className: "force-contact-banner"
                }, N.a.createElement("div", {
                    className: "icon icon-close force-contact-close-button",
                    onClick: this.hide,
                    style: {
                        display: i ? "" : "none"
                    }
                })), N.a.createElement("div", {
                    className: "force-contact-content"
                }, N.a.createElement("p", {
                    className: "force-contact-tips"
                }, o), N.a.createElement("p", {
                    className: "force-contact-desc"
                }, N.a.createElement("b", null, s), r || "，", "识别二维码并关注"), N.a.createElement("div", {
                    className: "force-contact-touch"
                }, N.a.createElement("img", {
                    src: a.imgUrl
                })), N.a.createElement("div", {
                    className: "force-contact-arrow-new"
                })));
                if ("group_detail" === e) {
                    var d = this.props.data || {}
                      , h = d.avatars || {}
                      , f = (h.className || "") + " " + (d.className || "")
                      , m = d.tipContent || N.a.createElement("p", {
                        className: "force-contact-tips"
                    }, d.tip || c);
                    p = "function" == typeof d.resetUiForce ? d.resetUiForce(d, scope, {
                        subContent: l,
                        canClosed: i,
                        tipContent: m
                    }) : N.a.createElement("div", {
                        className: "force-contact-main " + f,
                        style: a.style
                    }, N.a.createElement("p", {
                        className: "user-id"
                    }, a.userId), d.fullContent || null, N.a.createElement("div", {
                        className: "force-contact-content_new"
                    }, i && N.a.createElement("div", {
                        className: "fc-close-btn",
                        onClick: this.hide
                    }), h.content, m, d.subContent || l, d.imgContent || N.a.createElement("img", {
                        className: "receive-red-packet-contact-touch",
                        src: a.imgUrl
                    }), N.a.createElement("div", {
                        className: "scan-line"
                    })))
                }
                if ("goods_comments" === e) {
                    var g = this.props.data || {}
                      , _ = g.tipContent || N.a.createElement("p", {
                        className: "force-contact-tips"
                    }, g.tip || c);
                    p = N.a.createElement("div", {
                        className: "force-contact-main",
                        style: a.style
                    }, N.a.createElement("p", {
                        className: "user-id"
                    }, a.userId), N.a.createElement("div", {
                        className: "force-contact-content_new"
                    }, i && N.a.createElement("div", {
                        className: "fc-close-btn",
                        onClick: this.hide
                    }), _, l, N.a.createElement("img", {
                        className: "receive-red-packet-contact-touch",
                        src: a.imgUrl
                    }), N.a.createElement("div", {
                        className: "scan-line"
                    })))
                }
                return n === x.QRCodeType.ABAlert ? p = N.a.createElement("div", {
                    className: "force-contact-main",
                    style: a.style
                }, N.a.createElement("div", {
                    className: "ab-force-contact-content"
                }, N.a.createElement("div", {
                    className: "ab-close-button",
                    onClick: this.hide
                }), N.a.createElement("div", {
                    className: "ab-tick"
                }), N.a.createElement("p", {
                    className: "ab-after-pay"
                }, "支付成功"), N.a.createElement("div", {
                    className: "ab-line"
                }), N.a.createElement("div", {
                    className: "ab-force-contact-download",
                    onClick: this.forwardDownloadAPP
                }, N.a.createElement("span", null, "前往", a.shopName, " App 跟踪物流")))) : n === x.QRCodeType.AfterpayAlert && (p = N.a.createElement("div", {
                    className: "force-contact-main",
                    style: a.style
                }, N.a.createElement("div", {
                    className: "afterpay-contact-content"
                }, N.a.createElement("div", {
                    className: "ab-tick"
                }), N.a.createElement("p", {
                    className: "ab-after-pay"
                }, "支付成功"), N.a.createElement("p", {
                    className: "ab-force-contact-tips"
                }, "建议关注", a.shopName), N.a.createElement("p", {
                    className: "ab-force-contact-desc"
                }, "关注后才能收到发货通知哦~"), N.a.createElement("img", {
                    className: "ab-force-contact-touch",
                    src: a.imgUrl
                }), N.a.createElement("div", {
                    className: "ab-force-contact-arrow-new"
                }), N.a.createElement("div", {
                    className: "extra-hint"
                }, N.a.createElement("b", null, "长按指纹"), "识别二维码来关注")))),
                p
            },
            render: function() {
                return this.showTemplate()
            }
        })
          , Q = {
            Title: "请回到QQ首页搜索关注拼多多",
            GifUrl: "base/qq/fc_search.gif"
        }
          , V = {
            Title: "请回到微信首页搜索关注拼多多",
            GifUrl: "base/wechat/fc_search_v3.gif"
        }
          , q = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QAAAAAAAD5Q7t/AAAACXBIWXMAAAsSAAALEgHS3X78AAAGwElEQVRo3u2af4wdVRXHP2/XLm1BTMCCtGNLEQS6nUoVEiIwUEkMDTGZBqq0JOrQSBSE4sMKhEMW5aQCtg0W6w9Qp4Gm/AGUMRL5IabJiKSgQnWEVi1gy0CXrcJCIuiybPnjztvO3jfv7XvPNwYSvskme879ce537o9z7rmvQskQkRnACcBOVd1Xpq2ekoksBXYDMbBHRJa/Z8kAa4Fp2f9TM/ndRUZEjhSRD7VQ9aOW/JEW+p4uIrNKJ5MZug/YCwyJyMpOjDbpfwkwCKQiEovIEaWRAS4HfKAC9AFrRWR+l4jMAELgg5nqDGB1mWSOseReYH03yGQDt5fu3DLJ3FugW5Qtj44hIicBFxUU3VMaGVV9CHiwoGitiEz9H/isLxjLM8DtpZHJ8A3gLUs3F7iiExaZLzqjyI6qjpZKRlV3AhsKiq4VkaPaJDIVWFNQ9EtVfbjdsXXqNL8N2KHJIcB3Ld1uS37JklcBsy3df4ErOxlUxfpS04GNwBJgBzCgqvcVNRSRrwI/stT7gY+p6vNZnaXAncBBwAhwoarek5UdjPEph1h9rFHVVQ1sngrcDHwaEyJdoKpDtXJ7Zq4GlgIfAFxgi4g8ICLzCvq+HfhTwceZUxNU9W5MFHA6MLNGJMNhBUQGgRsKSMwWkc3AY5j91QssAm5pNjNbgbMKBj4K3AZcp6qv5OqfCfwm6xzg78ACVf0PLaDA3pdU9Y5c+TSgClzLgRgvjxdUdXyZ9uZLPM87DvAKGvUApwArPM/7t+d5T8VxPBbH8W7P8x7PPsrDwApVfb0VIpm9ezF7ZAi4UVU3ZSQqnuctAyLMkp/SoItfxXE87vvsmekDvgdcgllqjfA0sExVk1YH3ipEZCawGTizSbX9wF3Apao6XFNOGLCqjgArReQnmHD9nAad9WO88/HdJgP8bBIiTwGXqerv7IJKk0a1KPZm4NgGVQ5W1Te6yURE9lJ8VdgLCLBRVceK2jb1M9mx3A98E7D3wm+7TSTDA5Y8glklx6vqzxsRgeb7okZoBBN7bQYGgMWYuOniEoiACZemAadhjmJR1V0l2Xof/xdUAETkEuAawGlSdwyzvL6mqo+WPbB169YtwlwN5tF8bw8CA9Vq9baKiJyI8RuVFmwAvAjMUdW3SyQyJbMzo8UmbwP9PcD8NogAzGrDSKc4sk0bvcD8Hkyw2M5X3qOqgyWTeQkzM61iFHiyR1X/BqwAngVeneTvj8D5JROhWq2OAedl9iYb0x4gqFarz5c9rvfRKVre+Gma9gGXAudijmhxHKflcL9VhGHYh7m/nAZsA9YEQTDcNTJpmhYFnFscxzmvBDI3Ad/KqYYwPnBjEARjzdo2DTTTNJ2XpukjwBbqI2c/TdNpdB8XWvIRmGvBH8IwbHY1KCaTpumH0zTdgDm2z27Qdgho6XrcJl5ooF8IbA3DcHMYhrOLKkxYZmmaVjDR8GpMwqER/gksdxzn191mEobhAuAXwNFNqr2JybfdEATBeELSJrMSK+NhYRT4ITDgOM4wQJIkJwJfAFJgk+u6Lc9WFEU9GL+1ALjf9/1tGaFaIuNq6jM4eawPgmD8WcUm0yg7AybHfKXjOM/UFEmS9ANPANMz1aPAWa7rthRRRFG0iQN7ZAw4x/f98dkOw3AWJidxAcWH1e4gCI6uCfae+UtBg13A5xzHWZwnkuHWHBEw+bFT7Q7iOK7LrkRRdBQTN3sPsCGKor6aIgiCF4MgWI5J+j1eMLYdWB3k8R1ge/b/q5jrcr/jOPfbvSRJsgSTiLMx7nviOP5UHMc7gJE4jp+O4/iTuXpvYK7EeRwHXGZ3GATBtozQCg6keP+BWYrjqJu67BCYA7zsOM6bBYMlSZKpGMdpPwY96Lru4hyZ3wMn58q3e563MDc7twJfL/gYH/d9/+Ui22EYTsFkSfcEQTDhlaAuB+A4zv6MdTNcUUDkLcz9PY+FlrzAkq8HlgGH53SHAgp8pchwdno9V1TW9itAkiQzMeGGjQ2u6+60dL2WPMGe7/v/ygjZuCiKopNpE508aaym/rjch3nm6AQ/pv7g6QHWRVHUzqWxPTJJkpwCfLGg6DrXdYc7YeL7/ij1yxNMtv/zpZEBvkz9obEd+GknRHKEHsEkyYvslUZmuEBXbdVJToJVmBeBPF4rk8wtHPBDAOtd193aBSL4vr8LuAqT4QdzHR4ojYzruvswfuN04BOu63b15ya+738f83Ouz2B8zV/bad/WadEu4jgexKSNanjF87zDO+1vMpT9Ey37AfcHZRordWYA4jj+LMbz/9nzvLbf9tvBO0XbJi+MSyc4AAAAAElFTkSuQmCC"
          , F = M()({
            getInitialState: function() {
                return {
                    retryCnt: 0
                }
            },
            componentWillMount: function() {
                var e = s.b.isQQPlatform();
                this.GifUrl = P.a.getCDNImgURL(e ? Q.GifUrl : V.GifUrl),
                this.setState({
                    title: e ? Q.Title : V.Title,
                    gifUrl: this.GifUrl
                }),
                g.default.disableScroll()
            },
            componentDidMount: function() {
                n("o1JZ")
            },
            onGifLoadFailed: function() {
                this.setState({
                    retryCnt: this.state.retryCnt + 1,
                    gifUrl: this.GifUrl + "?retry=" + this.state.retryCnt
                })
            },
            render: function() {
                return N.a.createElement("div", {
                    className: "fc-search-popup"
                }, N.a.createElement("div", {
                    className: "panel"
                }, N.a.createElement("p", {
                    className: "title"
                }, this.state.title), N.a.createElement("p", {
                    className: "hint"
                }, "为了接收发货通知，购买前需先关注"), N.a.createElement("div", {
                    className: "gif-area"
                }, N.a.createElement("img", {
                    className: "loading-icon",
                    src: q
                }), N.a.createElement("img", {
                    className: "source",
                    src: this.state.gifUrl,
                    onError: this.onGifLoadFailed
                }))))
            }
        })
          , H = A.a.constant
          , j = {};
        j = A.a.get(location.host);
        var K, J = {
            prepareQQSDK: function(e, t) {
                var n = null
                  , a = Math.random().toString().substring(2)
                  , r = Date.now().toString()
                  , i = "qq/jsapi/signature?" + c.a.buildQuery({
                    noncestr: a,
                    timestamp: r,
                    url: location.href.split("#")[0],
                    open_app_id: j.ApiKey.QQPublic
                });
                T.a.apiRequest("GET", i, null, function(i) {
                    n = i.signature,
                    function() {
                        if (null != window.mqq && null != n) {
                            if (window.qqReady = !0,
                            u.a.call(t, !0),
                            "function" == typeof window.qqAfterReady)
                                u.a.call(window.qqAfterReady);
                            else if (u.a.isArray(window.qqAfterReady))
                                for (; window.qqAfterReady.length > 0; )
                                    u.a.call(window.qqAfterReady.pop());
                            window.qqAfterReady = null,
                            mqq.config({
                                debug: !1,
                                appId: j.ApiKey.QQPublic,
                                timestamp: r,
                                nonceStr: a,
                                signature: n,
                                jsApiList: ["showMenuItems", "hideMenuItems", "onMenuShareAppMessage", "onMenuShareTimeline", "onMenuShareQQ", "onMenuShareQZone", "previewImage", "chooseImage", "uploadImage", "getLocation"]
                            }),
                            mqq.ready(function() {
                                var t = ["menuItem:share:appMessage", "menuItem:share:qq", "menuItem:share:QZone"]
                                  , n = ["menuItem:favorite", "menuItem:openWithSafari", "menuItem:openWithQQBrowser", "menuItem:share:email"]
                                  , a = j.shop.weChatTimelineShareDisabled;
                                j.shop.qqTimelineShareDisabled ? n.push("menuItem:share:timeline") : null != a && a && !e ? n.push("menuItem:share:timeline") : t.push("menuItem:share:timeline"),
                                mqq.hideMenuItems({
                                    menuList: n
                                }),
                                mqq.showMenuItems({
                                    menuList: t
                                })
                            }),
                            mqq.error(function(e) {
                                u.a.call(t, !1)
                            })
                        }
                    }()
                })
            },
            qqForwardContact: function(e) {
                e = e || j.QQContactUrl;
                var t = {
                    link: location.href
                };
                u.a.saveToLocalStorage(H.LocalStorageKey.LastVisitData, I()(t)),
                setTimeout(function() {
                    location.href = e
                }, 0)
            },
            qqForwardForceContact: function(e, t, n) {
                e = e || {};
                t = t || j.QQContactUrl,
                e.notTester ? e.isNormal && d.a.trackingRecord({
                    event_type: "force_contact_normal_navigation",
                    url: location.href
                }) : d.a.trackingRecord({
                    event_type: "force_contact_test_navigation",
                    url: location.href
                });
                var a = H.QRCodeType.DefaultV2;
                e.resubscribe ? a = H.QRCodeType.Resubscribe : e.isNewUserGroup && (a = H.QRCodeType.NewUserGroup),
                this.setLastVisitData(),
                this.qqForceContactStrategy({
                    type: a,
                    eventType: n,
                    trackingParams: e.trackingParams,
                    isShowButton: e.isShowButton,
                    isServiceDataCard: e.isServiceDataCard,
                    qrCodeUrl: e.qrCodeUrl,
                    ABTest: e.ABTest
                })
            },
            qqForceContactStrategy: function(e) {
                var t = (e = e || {}).ABTest;
                if (e.ABTest) {
                    var n = t.result(p.a.userID, !0, j.AppID.QQPublic)
                      , a = {
                        op: "impr",
                        page_section: "subscribe_popup",
                        page_el_sn: e.isShowButton ? "98997" : "99565"
                    };
                    n.isQRCode ? a.style = "qrcode" : n.isSearch ? a.style = "search" : n.isMP ? a.style = "mp" : n.isLink && (a.style = "link"),
                    d.a.trackingRecord(u.a.extend(e.trackingParams || {}, a, {
                        page_name: e.pageName || ""
                    }));
                    var r = document.createElement("DIV");
                    n.isQRCode ? (document.body.appendChild(r),
                    R.a.render(N.a.createElement(B, {
                        type: e.type,
                        eventType: e.eventType
                    }), r)) : n.isSearch ? (document.body.appendChild(r),
                    R.a.render(N.a.createElement(F, null), r)) : n.isMP ? setTimeout(function() {
                        location.href = e.mpUrl || n.mpUrl
                    }, 0) : n.isLink && g.default.showJSAlert(H.AlertType.Alert.FCLink, function() {
                        location.href = e.link || n.link
                    }, null, null, {})
                }
            },
            qqContactTesterForward: function(e, t) {
                var n = j.QQContactUrl;
                !((parseInt(t, 10) || 0) === H.EVENT_TYPE.LUCKY_DRAW) && j.ForceContactUrl && (n = j.QQContactUrl);
                var a = {
                    goods_id: e.goodsID
                };
                e.groupID && (a.group_id = e.groupID),
                e.groupOrderID ? a.group_order_id = e.groupOrderID : e.wtID && (a.wt_id = e.wtID),
                this.qqForwardForceContact(e, n, t)
            },
            qqForceContact: function(e, t) {
                if (s.b.isQQPlatform()) {
                    t = t || {};
                    var n = H.ContactURLType.HighPrice
                      , a = s.b.isMobile ? s.b.isMobile[0] : null
                      , r = "";
                    "iPhone" === a ? r = "ios" : "Android" === a && (r = "android");
                    var i = {
                        contact_url_type: n,
                        check_is_active: "1",
                        check_app_login: t.checkAppLogin ? "1" : null,
                        check_app_login_contain_mobile: "1",
                        check_new_app: "1",
                        check_sub_content: "1",
                        platform: r
                    };
                    T.a.apiRequest("GET", "user/me?" + c.a.buildQuery(i), null, function(t) {
                        var n = parseInt(t.uid, 10);
                        localStorage.getItem(H.LocalStorageKey.UID) || u.a.saveToLocalStorage(H.LocalStorageKey.UID, n.toString(36)),
                        t.is_subscribed ? u.a.call(e, t) : u.a.call(e, t, !0, !0, n)
                    }, function(t) {
                        u.a.call(e, t)
                    })
                } else
                    u.a.call(e)
            },
            doAfterQQReady: function(e) {
                window.qqAfterReady || !s.b.isQQPlatform() ? u.a.call(e) : (window.qqAfterReady = window.qqAfterReady || [],
                window.qqAfterReady.push(e))
            }
        }, Y = n("GQeE"), z = n.n(Y), Z = n("YEIV"), X = n.n(Z), $ = A.a.constant, ee = A.a.get(location.host), te = ["addDownloadTask", "queryDownloadTask", "installDownloadTask", "showMenuItems", "hideMenuItems", "onMenuShareAppMessage", "onMenuShareTimeline", "onMenuShareQQ", "onMenuShareQZone", "onMenuShareWeibo", "addCard", "chooseCard", "openCard", "previewImage", "editAddress", "chooseImage", "uploadImage", "getLocation", "openAddress", "getInstallState", "launch3rdApp", "launchApplication", "startRecord", "stopRecord", "uploadVoice"], ne = {
            SHARE_SESSION: "menuItem:share:appMessage",
            SHARE_QQ: "menuItem:share:qq",
            SHARE_QZONE: "menuItem:share:QZone",
            SHARE_QQ_WEIBO: "menuItem:share:weiboApp",
            FAVORITE: "menuItem:favorite",
            OPEN_WITH_SAFARI: "menuItem:openWithSafari",
            SHARE_EMAIL: "menuItem:share:email",
            SHARE_TIMELINE: "menuItem:share:timeline",
            COPY_URL: "menuItem:copyUrl"
        }, ae = [ne.OPEN_WITH_SAFARI, ne.SHARE_EMAIL], re = {
            WECHAT_SESSION: 1,
            WECHAT_TIMELINE: 2,
            QQ_CHAT_SESSION: 4,
            QQ_ZONE: 5
        }, ie = (K = {},
        X()(K, re.WECHAT_SESSION, ne.SHARE_SESSION),
        X()(K, re.WECHAT_TIMELINE, ne.SHARE_TIMELINE),
        X()(K, re.QQ_CHAT_SESSION, ne.SHARE_QQ),
        X()(K, re.QQ_ZONE, ne.SHARE_QZONE),
        K), oe = z()(re).reduce(function(e, t) {
            return e[re[t]] = 0,
            e
        }, {}), se = {
            prepareWeChatSDK: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = e.marketActivityID || ""
                  , a = Math.random().toString().substring(2)
                  , i = Date.now().toString()
                  , s = (window.rawData && window.rawData.wechatShareDomain || {}).wechatKey || ee.ApiKey.WeChat
                  , l = function() {
                    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                      , r = n.openAppID
                      , c = n.share
                      , l = n.mirror
                      , p = n.shareTypeEnable
                      , h = n.signature;
                    if (window.wx && h) {
                        var f = o()({}, n);
                        l ? s = r : c && r && (s = r,
                        h = " "),
                        location.hostname.indexOf(".ishangtong.com") > -1 && (/^\/group\d+/.test(location.pathname) || /act_group/.test(location.pathname)) && window.rawData && window.rawData.showShareTimeline && (h = " "),
                        f.wechatAppID = s,
                        wx.config({
                            debug: !1,
                            beta: !0,
                            appId: s,
                            timestamp: i,
                            nonceStr: a,
                            signature: h,
                            jsApiList: te
                        }),
                        wx.ready(function() {
                            var n = function() {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                                  , t = arguments[1];
                                return e = o()({}, oe, e),
                                z()(e).reduce(function(n, a) {
                                    a = parseInt(a, 10);
                                    var r = ie[a];
                                    if (t && [re.WECHAT_SESSION, re.WECHAT_TIMELINE].indexOf(a) < 0)
                                        r && n.menuShareItemsToHide.push(r);
                                    else {
                                        var i = e[a] ? n.menuShareItemsToShow : n.menuShareItemsToHide;
                                        r && i.push(r)
                                    }
                                    return n
                                }, {
                                    menuShareItemsToShow: [],
                                    menuShareItemsToHide: []
                                })
                            }(p, e.onlyWeChat)
                              , a = n.menuShareItemsToShow
                              , r = n.menuShareItemsToHide
                              , i = []
                              , s = ae.concat(r);
                            if (e.disableShare ? s = s.concat(a) : i = i.concat(a),
                            e.disableCopyUrl && s.push(ne.COPY_URL),
                            e.enableBroswerOpen && s.splice(0, 1),
                            wx.hideMenuItems({
                                menuList: s
                            }),
                            wx.showMenuItems({
                                menuList: i
                            }),
                            window.wxReady = !0,
                            u.a.call(t, !0, f),
                            "function" == typeof window.wxAfterReady)
                                u.a.call(window.wxAfterReady);
                            else if (u.a.isArray(window.wxAfterReady))
                                for (; window.wxAfterReady.length > 0; )
                                    u.a.call(window.wxAfterReady.pop());
                            window.wxAfterReady = null
                        }),
                        wx.error(function(e) {
                            d.a.trackingRecord({
                                op: "error",
                                event: "wx_error",
                                signature: h,
                                res: I()(e)
                            }),
                            u.a.call(t, !1, f)
                        })
                    }
                }
                  , p = "weixin/jsapi/signature?" + c.a.buildQuery({
                    page_sn: h.a.getInstance().getPageSN(),
                    noncestr: a,
                    timestamp: i,
                    open_app_id: s,
                    url: location.href.split("#")[0],
                    activity: n
                });
                return new r.a(function(e, t) {
                    T.a.apiRequest("GET", p, null, function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        e({
                            signature: t.signature,
                            openAppID: t.open_app_id,
                            shareDomain: t.share_domain,
                            share: !!parseInt(t.share, 10),
                            mirror: !!parseInt(t.mirror, 10),
                            shareTypeEnable: t.share_type_enable,
                            magicTrace: t.magic_trace
                        })
                    }, function() {
                        e({})
                    }, !0, !1, !0)
                }
                ).then(function(e) {
                    l(e)
                })
            },
            doAfterWxReady: function(e) {
                window.wxReady || !s.b.isWeChatPlatform() ? u.a.call(e) : (window.wxAfterReady = window.wxAfterReady || [],
                window.wxAfterReady.push(e))
            },
            setLastVisitData: function() {
                var e = {
                    link: location.href
                };
                u.a.saveToLocalStorage($.LocalStorageKey.LastVisitData, I()(e))
            },
            weChatForwardForceContact: function(e, t, n) {
                t = t || ee.ContactUrl,
                e.isNormal && d.a.trackingRecord({
                    event_type: "force_contact_normal_navigation",
                    url: location.href
                }),
                this.setLastVisitData();
                var a = $.QRCodeType.Default;
                e.resubscribe ? a = $.QRCodeType.Resubscribe : e.isNewUserGroup ? a = $.QRCodeType.NewUserGroup : e.groupPageForceContact ? a = $.QRCodeType.GPAlert : e.portalPageForceContact ? a = $.QRCodeType.PPAlert : e.freeGroupForceContact && (a = $.QRCodeType.FreeGroupForceContact),
                a === $.QRCodeType.ABAlert && T.a.apiRequest("post", "subscriber/track", {
                    src: "ab",
                    goods_id: e.goodsID,
                    group_order_id: e.groupOrderID,
                    wt_id: e.wtID
                }, null, null, null, null, !0),
                this.weChatForceContactStrategy({
                    type: a,
                    eventType: n,
                    pageName: e.pageName,
                    ABTest: e.ABTest,
                    trackingParams: e.trackingParams,
                    abTestForceContactSubTitle: e.abTestForceContactSubTitle,
                    options: e
                })
            },
            weChatForceContactStrategy: function(e) {
                var t = (e = e || {}).ABTest
                  , n = sessionStorage.getItem($.SessionStorageKey.SubscribeContent)
                  , a = null;
                if (n)
                    try {
                        a = JSON.parse(n)
                    } catch (e) {
                        a = null
                    }
                var r = {};
                if (a && a.type)
                    switch (d.a.trackingRecord(u.a.extend({
                        op: "impr",
                        page_section: "subscribe_popup"
                    }, e.trackingParams || {}, {
                        page_name: e.pageName || "",
                        style: {
                            q: "qrcode",
                            p: "mp",
                            s: "search",
                            h: "link",
                            qs: "qrcodeSecond"
                        }[a.type]
                    })),
                    a.type) {
                    case "q":
                        r.isQRCode = !0,
                        r.qrCodeUrl = a.content;
                        break;
                    case "qs":
                        r.isQRCode = !0,
                        r.qrCodeUrl = a.content,
                        r.abTest = !0;
                        break;
                    case "p":
                        r.isMP = !0,
                        r.mpUrl = a.content;
                        break;
                    case "s":
                        r.isSearch = !0;
                        break;
                    case "h":
                        r.isLink = !0,
                        s.b.isShowSMAlertPlatform() ? r.smAlertUrl = a.content : r.link = a.content
                    }
                else
                    r = t.result(p.a.userID, !1, ee.AppID.WeChat);
                var i = document.createElement("DIV");
                r.isQRCode ? (document.body.appendChild(i),
                R.a.render(N.a.createElement(B, {
                    type: e.type,
                    eventType: e.eventType,
                    qrCodeUrl: r.qrCodeUrl,
                    pageName: e.pageName,
                    abTest: r.abTest || !1,
                    abTestForceContactSubTitle: e.abTestForceContactSubTitle || !1,
                    data: e.options
                }), i)) : r.isSearch ? (document.body.appendChild(i),
                R.a.render(N.a.createElement(F, null), i)) : r.isMP ? setTimeout(function() {
                    location.href = e.mpUrl || r.mpUrl
                }, 0) : r.isLink && (s.b.isShowSMAlertPlatform() ? (document.body.appendChild(i),
                R.a.render(N.a.createElement(B, {
                    type: $.QRCodeType.SMAlert,
                    smAlertUrl: r.smAlertUrl,
                    pageName: e.pageName,
                    eventType: e.eventType,
                    data: e.options
                }), i)) : g.default.showJSAlert($.AlertType.Alert.FCLink, function() {
                    location.href = e.link || r.link
                }, null, null, {}))
            },
            weChatContactTesterForward: function(e, t) {
                var n = this
                  , a = ee.ContactUrl;
                !((parseInt(t, 10) || 0) === $.EVENT_TYPE.LUCKY_DRAW) && ee.ForceContactUrl && (a = ee.ForceContactUrl);
                var r = {
                    goods_id: e.goodsID
                };
                e.groupID && (r.group_id = e.groupID),
                e.groupOrderID && (r.group_order_id = e.groupOrderID),
                T.a.apiRequest("post", "subscriber/track", r, function(r) {
                    n.weChatForwardForceContact(e, a, t)
                }, function(r) {
                    n.weChatForwardForceContact(e, a, t)
                })
            },
            weChatForceContact: function(e, t, n, a, r) {
                if (s.b.isWeChatPlatform()) {
                    var i = {};
                    (r = r || {}).notTester = !0;
                    var o = t ? $.ContactURLType.LowPrice : $.ContactURLType.HighPrice
                      , c = s.b.isMobile ? s.b.isMobile[0] : null
                      , l = "";
                    "iPhone" === c ? l = "ios" : "Android" === c && (l = "android");
                    var d = {
                        contact_url_type: o,
                        check_app_login: r.checkAppLogin ? "1" : null,
                        check_app_login_contain_mobile: "1",
                        check_is_active: "1",
                        check_is_ten_yuan: "1",
                        check_new_app: "1",
                        check_weixin_sp: $.ForceContactAppIDs.indexOf(ee.AppID.WeChat) >= 0 ? "1" : null,
                        check_sub_content: s.b.isShowSMAlertPlatform() ? "1" : "2",
                        get_url: "1",
                        platform: l
                    };
                    r.checkUserSharable && (d.check_user_sharable = "1"),
                    void 0 != r.eventType && (d.event_type = r.eventType);
                    var h = function() {
                        i.grade && (i.userInfo || i.userInfoFailed) && (i.userInfoFailed ? u.a.call(e) : function() {
                            var t = i.userInfo;
                            t.contact_url && (a && ee.ContactUrl ? ee.ContactUrl = t.contact_url : !a && n && ee.ForceContactUrl && (ee.ForceContactUrl = t.contact_url));
                            var r = p.a.selfInfo.getInstance(i.grade)
                              , o = r.getCreateOrderContact()
                              , s = parseInt(t.uid, 10)
                              , c = t.app_download || {};
                            if (u.a.isArray(c) && (c = {}),
                            c.gender = t.gender,
                            c.isNewAppUser = t.is_new_app_user,
                            c.isSubscribed = t.is_subscribed,
                            c.hasAppLogin = t.has_app,
                            c.hasAppContainMobile = t.has_app_contain_mobile,
                            c.orderForceContact = o,
                            c.groupBannerForceContact = r.getGroupBannerContact(),
                            c.groupPageForceContact = r.getGroupPageContact(),
                            c.monthActive = t.user_tags && t.user_tags.active || "0",
                            c.tenYuan = t.user_tags && t.user_tags.ten_yuan || "0",
                            p.a.userID = s,
                            !t.is_subscribed) {
                                var l = t.sub_content ? I()(t.sub_content) : null;
                                return u.a.saveToSessionStorage($.SessionStorageKey.SubscribeContent, l),
                                void (t.cancel_subscribe ? u.a.call(e, o, !0, s, c) : n || "0" !== c.tenYuan ? u.a.call(e, o, !1, s, c) : u.a.call(e, !1, !1, s, c))
                            }
                            u.a.call(e, !1, !1, s, c)
                        }())
                    };
                    p.a.requestSelfInfo(d, function(e) {
                        i.userInfo = e,
                        h()
                    }, function() {
                        i.userInfoFailed = !0,
                        h()
                    }),
                    i.grade = 2
                } else
                    u.a.call(e)
            },
            hideTimelineInWeChatMenu: function() {
                s.b.isWeChatPlatform() && this.doAfterWxReady(function() {
                    window.wx && wx.hideMenuItems({
                        menuList: ["menuItem:share:timeline"]
                    })
                })
            },
            weChatGetAPPInstallState: function() {
                var e = {
                    installed: !1,
                    version: "",
                    ready: !1
                };
                return new r.a(function(t, n) {
                    window.WeixinJSBridge && window.WeixinJSBridge.invoke ? window.WeixinJSBridge.invoke("getInstallState", {
                        packageName: "com.xunmeng.pinduoduo"
                    }, function(a) {
                        e.ready = !0,
                        a.versionName ? (e.installed = !0,
                        e.version = a.versionName,
                        t(e)) : n(e)
                    }) : n(e)
                }
                )
            },
            wechatLaunchPDDApp: function(e, t, n, a) {
                /*var r = this
                  , i = h.a.getInstance().getExtendTransferParameters(!0)
                  , o = document.createElement("a");
                if (o.href = c.a.buildURL(i, e),
                e = (o.pathname + o.search).slice(1),
                s.b.WeChatCurrent === s.b.WeChatAndroid)
                    this.doAfterWxReady(function() {
                        r.weChatGetAPPInstallState().then(function(a) {
                            u.a.compareVersion(a.version, s.b.launchAppVersion) > 0 ? r.wechatLaunchApplication(e, t, n) : u.a.call(n)
                        }, n).catch(n)
                    });
                else if (s.b.WeChatCurrent === s.b.WeChatIOS) {
                    s.b.IOSSystemVersion.split(".");
                    this.doAfterWxReady(function() {
                        r.wechatLaunchApplication("pinduoduo://com.xunmeng.pinduoduo/" + e, t, n)
                    })
                } else
                    u.a.call(n)*/
            },
            wechatLaunch3rdApp: function(e, t, n) {
                var a = "from=wx_webview&forward_url=" + encodeURIComponent(e);
                this.doAfterWxReady(function() {
                    wx && wx.invoke ? wx.invoke("launch3rdApp", {
                        appID: "wx77d53b84434b9d9a",
                        extInfo: a,
                        messageExt: e
                    }, function(e) {
                        "launch_3rdApp:ok" === e.err_msg ? "function" == typeof t && t(e) : "function" == typeof n && n(e)
                    }) : "function" == typeof n && n()
                })
            },
            wechatLaunchApplication: function(e, t, n) {
                var a = "from=wx_webview&forward_url=" + encodeURIComponent(e);
                this.doAfterWxReady(function() {
                    wx && wx.invoke ? wx.invoke("launchApplication", {
                        appID: "wx77d53b84434b9d9a",
                        extInfo: a,
                        messageExt: e
                    }, function(e) {
                        "launchApplication:ok" === e.err_msg ? "function" == typeof t && t(e) : "function" == typeof n && n(e)
                    }) : "function" == typeof n && n()
                })
            },
            weChatGetAPPInstallStateAfterWxReady: function(e) {
                var t = {
                    installed: !1,
                    version: "",
                    ready: !1,
                    wxCheckPdd: 2
                };
                this.doAfterWxReady(function() {
                    /*window.WeixinJSBridge && window.WeixinJSBridge.invoke ? window.WeixinJSBridge.invoke("getInstallState", {
                        packageName: "com.xunmeng.pinduoduo",
                        packageUrl: "pinduoduo://"
                    }, function(n) {
                        t.ready = !0,
                        n.versionName || n.err_msg && n.err_msg.match(/get_install_state:yes/) ? (t.installed = !0,
                        t.version = n.versionName,
                        t.wxCheckPdd = 1,
                        e(t)) : n.err_msg && n.err_msg.match(/get_install_state:no/) ? (t.wxCheckPdd = 0,
                        e(t)) : e(t)
                    }) : e(t)*/
                })
            },
            weChatOpenAddress: function(e, t) {
                var n = d.a.getLogID();
                if (s.b.isWeChatPlatform() && window.wx && window.wx.openAddress) {
                    d.a.trackingRecord({
                        log_id: n,
                        event: "open_address",
                        status: "start"
                    });
                    var a = function() {
                        wx.openAddress({
                            trigger: function(e) {},
                            success: function(t) {
                                "openAddress:ok" === t.errMsg ? (u.a.call(e, t),
                                d.a.trackingRecord({
                                    log_id: n,
                                    event: "open_address",
                                    status: "success"
                                })) : d.a.trackingRecord({
                                    log_id: n,
                                    event: "open_address",
                                    status: "error",
                                    msg: t.errMsg
                                })
                            },
                            cancel: function(e) {
                                d.a.trackingRecord({
                                    log_id: n,
                                    event: "open_address",
                                    status: "cancel"
                                })
                            },
                            fail: function(e) {
                                u.a.call(t),
                                d.a.trackingRecord({
                                    log_id: n,
                                    event: "open_address",
                                    status: "fail"
                                })
                            }
                        })
                    };
                    window.wxReady ? u.a.call(a) : (g.default.showToast("正在从微信获取"),
                    this.doAfterWxReady(a))
                }
            }
        }, ce = n("MCLT"), le = n.n(ce), ue = {
            ShareChannel: {
                Unknown: "unknown",
                AppMessage: "message",
                Timeline: "timeline",
                QQ: "qq",
                QQZone: "qzone",
                QQWeibo: "qq_weibo",
                SinaWeibo: "weibo"
            },
            ShareResult: {
                Success: "success",
                Fail: "fail",
                Cancel: "cancel",
                Complete: "complete"
            },
            ShareFakeUrl: {
                domain: "http://hz.pin18pin.com/",
                start: "https://open.weixin.qq.com/connect/oauth2/authorize?response_type=code&scope=snsapi_base&appid={0}&redirect_uri={1}"
            },
            ImgCDNDomain: "http://pinduoduoimg.yangkeduo.com/",
            WaterMark: {
                Default: "!share_v2",
                WeChatMsg: "!share_v3",
                Share: "!share",
                Transparent: "!transparent",
                None: "",
                NoLogo: "!share_v4"
            },
            ReferPageKeys: ["refer_page_name", "refer_page_section", "refer_page_element", "refer_page_id", "refer_page_sn", "refer_page_el_sn", "refer_mid", "refer_adg", "refer_cam", "refer_ced"]
        }, pe = A.a.shareType, de = ue.ShareChannel, he = ue.ShareResult, fe = function() {
            var e = {};
            return e[de.AppMessage] = "appMessage",
            e[de.Timeline] = "timeline",
            e[de.QQ] = "qq",
            e[de.QQZone] = "qqZone",
            e[de.QQWeibo] = "qqWeibo",
            e[de.SinaWeibo] = "sinaWeibo",
            e
        }(), me = function() {
            var e = [];
            for (var t in de)
                if (de.hasOwnProperty(t)) {
                    var n = de[t];
                    for (var a in he)
                        if (he.hasOwnProperty(a)) {
                            var r = he[a];
                            e.push(_e(n, r))
                        }
                }
            return e
        }(), ge = function() {
            var e = {};
            return e[pe.WeChatSession] = de.AppMessage,
            e[pe.WeChatTimeline] = de.Timeline,
            e[pe.Weibo] = de.SinaWeibo,
            e[pe.QQChatSession] = de.QQ,
            e[pe.QQZone] = de.QQZone,
            e[pe.TencentWeibo] = de.QQWeibo,
            e
        }();
        function _e(e, t) {
            return [fe[e], "Share", t.slice(0, 1).toUpperCase() + t.slice(1)].join("")
        }
        var ve = {
            createShareID: function(e) {
                e = e || 32;
                for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = t.length, a = "", r = 0; r < e; r++)
                    a += t.charAt(Math.floor(Math.random() * n));
                return a
            },
            getShareCallbackName: _e,
            getShareChannelByType: function(e) {
                return ge[e]
            },
            ShareCallbackNames: me,
            ChanelByTypeMap: ge
        }
          , Se = A.a.shareType
          , ye = ue.ShareChannel
          , Ae = function(e) {
            this.updateShareID(),
            e = e || {},
            this.dealWithOpts(e),
            this.shareCallbacks = {},
            this.shareURLs = {}
        }
          , Ee = A.a.get(location.host)
          , Ce = ["unionShareCallback", "forceShareToWeChatTimeline", "revertHardCodeFor161024", "onlyWeChat", "pageName", "extra", "keyParams", "disableShareWeibo", "cid"]
          , be = ["shareID", "title", "message", "timelineMessage", "thumbnailURL", "thumbnailURL4WeChatMsg", "shareURL", "shareURLs", "waterMark", "mini_object_path"].concat(Ce)
          , Ie = function() {
            var e = {
                code: null,
                from: null,
                isappinstalled: null,
                at: null,
                share_id: null,
                is_back: null,
                page_id: null,
                list_id: null
            };
            return ue.ReferPageKeys.forEach(function(t) {
                e[t] = null
            }),
            e
        }();
        Ae.prototype.dealWithOpts = function(e) {
            this.setupDefaultShareInfo(e),
            this.userID = e.userID,
            this.trackingRecord = e.trackingRecord,
            this.shareDomain = e.shareDomain,
            this.shareDomains = e.shareDomains,
            this.beiTaiShareDomains = e.beiTaiShareDomains,
            this.timelineDomain = e.timelineDomain,
            this.timelineAppId = e.timelineAppId
        }
        ,
        Ae.prototype.updateShareID = function(e) {
            this.shareID = ve.createShareID(),
            e && this.refreshShareURL()
        }
        ,
        Ae.prototype.updateShareUrl = function(e) {
            var t = this.shareDomain;
            return this.shareURL.match(/group\d+.html/) && (t = this.getShareDomain(e)),
            this.shareURL = c.a.buildURL(null, this.shareURL, t),
            this.shareURL
        }
        ,
        Ae.prototype.prepare = function(e, t) {
            this.prepareShareInfo(e, t)
        }
        ,
        Ae.prototype.prepareShareInfoCommon = function(e, t) {
            var n = this
              , a = h.a.getInstance();
            if (this.pageName = this.pageName || a.getPageName(),
            this.keyParams = this.keyParams || a.getKeyParams(),
            this.passQuery = this.passQuery || a.getExtendTransferParameters(!0),
            this.title = e.title || this.DEFAULT_SHARE_TITLE,
            this.message = e.message || this.DEFAULT_SHARE_DESCRIPTION,
            this.timelineMessage = e.timelineMessage || this.message,
            this.waterMark = e.waterMark,
            this.timelineDomain = e.timelineDomain || this.timelineDomain,
            this.timelineAppId = e.timelineAppId || this.timelineAppId,
            e.wechatAppID && (this.wechatAppID = e.wechatAppID),
            null == this.waterMark && (this.waterMark = ue.WaterMark.Default),
            e.thumbnailURL) {
                var r = e.thumbnailURL;
                this.thumbnailURL = P.a.addWaterMark(r, this.waterMark),
                this.waterMark === ue.WaterMark.Default && (this.thumbnailURL4WeChatMsg = P.a.addWaterMark(r, ue.WaterMark.WeChatMsg, !0)),
                this.waterMark === ue.WaterMark.NoLogo && (this.thumbnailURL4WeChatMsg = this.thumbnailURL)
            } else
                this.thumbnailURL = this.DEFAULT_SHARE_THUMBNAIL_URL;
            e.mini_object_path && (this.mini_object_path = e.mini_object_path),
            this.thumbnailURL4WeChatMsg = this.thumbnailURL4WeChatMsg || this.thumbnailURL,
            this.thumbnailURL = this.thumbnailURL.replace(/^\/\//, "http://"),
            this.thumbnailURL4WeChatMsg = this.thumbnailURL4WeChatMsg.replace(/^\/\//, "http://");
            var i = e.shareURL || this.DEFAULT_SHARE_URL
              , o = u.a.extend(c.a.parseQuery(i.split("?")[1]), {
                _wv: 41729,
                _wvx: 10,
                refer_share_id: this.shareID,
                refer_share_uid: this.userID,
                refer_share_channel: ye.AppMessage
            }, Ie, this.passQuery);
            for (var s in this.shareURL = c.a.buildURL(o, c.a.fullURL(i)),
            this.updateShareUrl(),
            ve.ChanelByTypeMap)
                if (ve.ChanelByTypeMap.hasOwnProperty(s)) {
                    var l = ve.ChanelByTypeMap[s];
                    this.shareURLs[s] = c.a.buildURL({
                        refer_share_channel: l
                    }, this.shareURL, this.shareDomains[s])
                }
            this.shareURLs[Se.WeChatTimeline] = e.timelineShortURL || this.shareURLs[Se.WeChatTimeline],
            this.shareURLs[Se.Weibo] = c.a.buildURL({
                refer_share_uid: null,
                refer_share_channel: null
            }, this.shareURLs[Se.Weibo]),
            ve.ShareCallbackNames.forEach(function(t) {
                u.a.isFunc(e[t]) && (n.shareCallbacks[t] = e[t])
            }),
            Ce.forEach(function(t) {
                null != e[t] && (n[t] = e[t])
            });
            var p = this.preparePlatformShare();
            u.a.isFunc(t) && t(p)
        }
        ,
        Ae.prototype.prepareShareInfo = function(e, t) {
            var n = this;
            s.b.isNativePlatform() && "function" == typeof n.getAppID ? n.getAppID().then(function(a) {
                n.wechatAppID = a,
                n.prepareShareInfoCommon(e, t)
            }).catch(function() {
                n.prepareShareInfoCommon(e, t)
            }) : n.prepareShareInfoCommon(e, t)
        }
        ,
        Ae.prototype.preparePlatformShare = function() {
            return !0
        }
        ,
        Ae.prototype.onShareClick = function(e, t) {
            var n = (t = t || {}).cid || this.cid
              , a = t.shareForm || "url"
              , r = t.campaign || a
              , i = {
                op: "event",
                sub_op: "share",
                share_id: this.shareID,
                share_channel: e,
                share_url: this.shareURLs[t.shareType],
                share_form: a,
                share_domain: this.getShareDomain(t.shareType),
                cid: n,
                campaign: r
            };
            this.wechatAppID && (i.share_app_id = this.wechatAppID),
            this.trackingRecord(i)
        }
        ,
        Ae.prototype.shareCallback = function(e, t, n) {
            if (n = n || {},
            u.a.isFunc(this.unionShareCallback))
                this.unionShareCallback(0, {
                    shareType: n.shareType,
                    isSuccess: n.isSuccess ? 1 : 0,
                    share_id: this.shareID,
                    share_channel: e,
                    share_result: t,
                    timeline_domain: this.timelineDomain
                });
            else {
                var a = {
                    op: "event",
                    sub_op: "share_result",
                    event: "share_result",
                    share_id: this.shareID,
                    share_channel: e,
                    share_result: t,
                    timeline_domain: this.timelineDomain
                };
                this.pageName && (a.useExistsParams = !0,
                a.page_name = this.pageName),
                this.trackingRecord(a);
                var r = ve.getShareCallbackName(e, t);
                u.a.isFunc(this.shareCallbacks[r]) && this.shareCallbacks[r]()
            }
            this.updateShareID(!0)
        }
        ,
        Ae.prototype.getShareInfo = function() {
            var e = {}
              , t = this
              , n = this.getUsefulKeys();
            for (var a in n.forEach(function(n) {
                null != t[n] && (e[n] = t[n])
            }),
            t.shareCallbacks)
                t.shareCallbacks.hasOwnProperty(a) && (e[a] = t.shareCallbacks[a]);
            return e
        }
        ,
        Ae.prototype.setupDefaultShareInfo = function(e) {
            var t = e.shop || Ee.shop;
            this.DEFAULT_SHARE_TITLE = t.name + "商城",
            this.DEFAULT_SHARE_DESCRIPTION = "风靡全国的拼单商城，优质商品新鲜直供，快来一起" + t.name + "吧",
            this.DEFAULT_SHARE_THUMBNAIL_URL = t.logo,
            this.DEFAULT_SHARE_URL = "/index.html"
        }
        ,
        Ae.prototype.getShareDomain = function(e) {
            if (e === Se.WeChatTimeline)
                return this.getTimeLineShareDomain();
            var t = [this.shareDomain].concat(this.beiTaiShareDomains || []);
            return t[Math.floor(Math.random() * t.length)]
        }
        ,
        Ae.prototype.getTimeLineShareDomain = function() {
            var e = this.shareDomains[Se.WeChatTimeline] || this.shareDomain;
            return "string" == typeof e ? e : e[Math.floor(Math.random() * e.length)]
        }
        ,
        Ae.prototype.refreshShareURL = function() {
            var e = {
                refer_share_id: this.shareID
            };
            for (var t in this.shareURL = c.a.buildURL(e, this.shareURL),
            this.shareURLs)
                this.shareURLs.hasOwnProperty(t) && (this.shareURLs[t] = c.a.buildURL(e, this.shareURLs[t]));
            this.preparePlatformShare()
        }
        ,
        Ae.prototype.getUsefulKeys = function() {
            return be
        }
        ;
        var Te = Ae
          , we = n("J66h")
          , Ne = function(e) {
            Te.call(this, e)
        }
          , ke = A.a.shareType
          , Re = ue.ShareResult
          , Pe = ue.ShareFakeUrl
          , De = [{
            name: "onMenuShareAppMessage",
            imgKey: "thumbnailURL4WeChatMsg",
            shareType: ke.WeChatSession
        }, {
            name: "onMenuShareTimeline",
            titleKey: "timelineMessage",
            shareType: ke.WeChatTimeline
        }, {
            name: "onMenuShareQQ",
            shareType: ke.QQChatSession
        }, {
            name: "onMenuShareQZone",
            shareType: ke.QQZone
        }, {
            name: "onMenuShareWeibo",
            shareType: ke.TencentWeibo
        }];
        le.a.inherits(Ne, Te),
        Ne.prototype.preparePlatformShare = function() {
            if ("undefined" == typeof wx)
                return !1;
            var e = this;
            return De.forEach(function(t) {
                if (u.a.isFunc(window.wx[t.name])) {
                    var n = ve.getShareChannelByType(t.shareType)
                      , a = e.shareURLs[t.shareType] || e.shareURL;
                    if (t.shareType === ke.WeChatTimeline && e.keyParams.needTimeline) {
                        var r = (window.rawData && window.rawData.wechatShareDomain || {}).domain;
                        if (r) {
                            var i = u.a.getRandomString(10)
                              , o = a.replace(e.shareDomain, "");
                            a = "http://" + r + "/" + (o = (o = we.Base64.encode(i + "/" + o)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, ","))
                        } else {
                            var s = a.replace(e.shareDomain, "")
                              , l = e.timelineDomain || "m.qdlsgg.cn";
                            a = u.a.format(Pe.start, e.timelineAppId || "wxa19650a24138625a", encodeURIComponent("http://" + l + s + "&xxx_state=123"))
                        }
                    }
                    t.shareType !== ke.QQChatSession && t.shareType !== ke.QQZone || (a += a.split("?").length <= 1 ? "?" : "&",
                    a += c.a.buildQuery({
                        sf_tag: "wechat"
                    })),
                    window.wx[t.name]({
                        title: e[t.titleKey] || e.title,
                        desc: e[t.descKey] || e.message,
                        imgUrl: e[t.imgKey] || e.thumbnailURL,
                        link: a,
                        trigger: function() {
                            e.onShareClick(n, {
                                shareType: t.shareType
                            })
                        },
                        success: function() {
                            e.shareCallback(n, Re.Success)
                        },
                        fail: function() {
                            e.shareCallback(n, Re.Fail)
                        },
                        cancel: function() {
                            e.shareCallback(n, Re.Cancel)
                        }
                    })
                }
            }),
            !0
        }
        ;
        var Le = {
            instance: null,
            getInstance: function(e) {
                return this.instance || (this.instance = new Ne(e)),
                this.instance
            }
        }
          , Oe = function(e) {
            Te.call(this, e),
            this.DEFAULT_SHARE_THUMBNAIL_URL = P.a.getCDNImgURL(We)
        }
          , Me = A.a.shareType
          , Ue = ue.ShareResult
          , We = "base/logo200.jpg"
          , xe = [{
            shareType: Me.QQChatSession
        }, {
            shareType: Me.QQZone
        }, {
            imgKey: "thumbnailURL4WeChatMsg",
            shareType: Me.WeChatSession
        }, {
            titleKey: "timelineMessage",
            shareType: Me.WeChatTimeline
        }];
        le.a.inherits(Oe, Te),
        Oe.prototype.preparePlatformShare = function() {
            var e = this;
            if ("undefined" == typeof mqq || !mqq.ui)
                return !1;
            mqq.ui.setOnShareHandler(function(t) {
                var n = xe[parseInt(t, 10)]
                  , a = {
                    title: e[n.titleKey] || e.title,
                    desc: e[n.descKey] || e.message,
                    share_type: t,
                    share_url: e.shareURLs[n.shareType] || e.shareURL,
                    image_url: e[n.imgKey] || e.thumbnailURL,
                    back: !0
                }
                  , r = ve.getShareChannelByType(n.shareType);
                e.onShareClick(r, {
                    shareType: n.shareType
                }),
                mqq.ui.shareMessage(a, function(t) {
                    switch (parseInt(t.retCode, 10)) {
                    case 0:
                        e.shareCallback(r, Ue.Success);
                        break;
                    case 1:
                    case -2:
                        e.shareCallback(r, Ue.Cancel);
                        break;
                    default:
                        e.shareCallback(r, Ue.Fail)
                    }
                })
            })
        }
        ;
        var Ge = {
            instance: null,
            getInstance: function(e) {
                return this.instance || (this.instance = new Oe(e)),
                this.instance
            }
        }
          , Be = ["shareToWeChatTimelineInAppDisabled", "template", "infoVisibleFlag", "subscribedTip", "subscribedDesc", "newUserGroupInfo", "imageURL", "complete", "timelineDomain", "timelineAppId", "useSubDirectoryURL", "imgShareInfo", "imgShareCallback", "imgShareFailCallback"]
          , Qe = 1;
        function Ve(e) {
            Te.call(this, e)
        }
        le.a.inherits(Ve, Te),
        Ve.prototype.prepareShareInfo = function(e, t) {
            Te.prototype.prepareShareInfo.call(this, e, t);
            var n = this;
            Be.forEach(function(t) {
                null != e[t] && (n[t] = e[t])
            })
        }
        ,
        Ve.prototype.getAppID = function() {
            return new r.a(function(e, t) {
                m.a.venderAppIds({
                    channels: [Qe]
                }, function(t) {
                    e(t["" + Qe])
                }, function() {
                    t("")
                })
            }
            )
        }
        ,
        Ve.prototype.getUsefulKeys = function() {
            return Te.prototype.getUsefulKeys.call(this).concat(Be)
        }
        ;
        var qe = {
            WeChat: Le,
            QQ: Ge,
            Native: {
                instance: null,
                getInstance: function(e) {
                    return this.instance || (this.instance = new Ve(e)),
                    this.instance
                }
            }
        }
          , Fe = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAMAAAArteDzAAAAP1BMVEUAAADgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISjgISikM4n4AAAAFHRSTlMAl8xnGKvX5fG5djMsWYYiC05DPAOsuhIAAAF3SURBVFjD7dfbbsMgDAZgEyhncmjy/s+6mbZaOrNuMp40afyXVvQFEhslMDLyB5PhF6IvQLOo6fvEF+hB1eyPH0S9Qqkajm6Uqu8l17l9qtZldEVVVRiFmahclD4BYRS2qgqjsHtUhVHIDlVhFIxFVRgFE1AVRc2y7BZVCXTZogr2dH70ojkGd6eE0DRXUBIt08lxU1BzjBprlo0W+/Cs0mk9DaszTHR/kEGb853eKz4DD53va4yGjv8VWOhib2T5VL9itQALTfWVe03q2KkRWOju0QyGrN9VhoWmakY6o2gGYKHGoVnaB9S08tCA5kbKa216AyxUt/cO4db0LNT49qX61vQ8dMYFrW30CjzUfEwMQQsw0bl2TRONwEWxnVITVcBFd2xFaCUDG8Xda2iGj2KDG2m07l4YzXiZNLrhIxVA6dhIo2WapvzlsKWUGmj/R/9ABzrQgQ50oAP9r6g/JOKf0YsIeiH/gP2xBp6zatUbvcLICOYNV6ZDhtuqsSkAAAAASUVORK5CYII="
          , He = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABCCAMAAADUivDaAAAAM1BMVEUAAABmZmZmZmZlZWVmZmZmZmZlZWVlZWVoaGhlZWVkZGRmZmZlZWVlZWVlZWVmZmZmZmauFdI/AAAAEHRSTlMAhnjzbtHHEBrfJrGXRzZXUNTSwgAAAPRJREFUWMPt1+sKgzAMBWC71NbLLuf9n3a6sxFYN2vq/gxyEBSFz9pGaLpdOYucuyPJCUtSbheGHo/0Q6swjXhmnNqEqwCYHwfk2iJcFkEuJyDwyi7c+O6V4HhuViFyBkhwVqJNCFwHEq+1CTaB1UCCFWI0BJiXkxJLZkAso2BVK8FaD509SjB/QcQkWBO2iYA1kuLHn5KRbQKvFL8vhT2jUKOs55j3z0WORcUnvVEj9EF6/8JsIzKAd8K6qE444cTviNNBYhrHqZnQOOGEE0444USdyDYhA1Lsfs1dRqrtwTXVPTjTw5y+6EfMwvCtK6pHu6I7B+8m1re+k3UAAAAASUVORK5CYII="
          , je = n("EhKJ")
          , Ke = h.a.getInstance()
          , Je = {
            Success: "success",
            Fail: "fail",
            Cancel: "cancel",
            Complete: "complete"
        }
          , Ye = {
            domain: "http://hz.pin18pin.com/",
            start: "https://open.weixin.qq.com/connect/oauth2/authorize?response_type=code&scope=snsapi_base&appid={0}&redirect_uri={1}"
        }
          , ze = P.a.getCDNImgURL("base/share_icons/share_sprite.png")
          , Ze = A.a.constant
          , Xe = A.a.shareType
          , $e = {};
        $e = A.a.get(location.host),
        n("Rr5R");
        var et = function() {
            var e = !$e.shop.weChatTimelineShareDisabled
              , t = !0
              , a = !0
              , r = {}
              , i = null
              , o = null
              , l = function() {
                return qe.Native.getInstance().getShareInfo()
            }
              , h = ["", "message", "timeline", "weibo", "qq", "qzone", "qq_weibo", "message", "timeline"];
            var f = n("fhzG")({
                getInitialState: function() {
                    return {
                        visible: !1,
                        animating: !1,
                        showIcons: !0,
                        canShareToWeChatTimeline: e,
                        canShareToQQ: t,
                        canShareToWeibo: a,
                        html: function() {}
                    }
                },
                share: function(e) {
                    var t = this
                      , n = u.a.extend(l(), t.props.shareInfo || {});
                    if (n.title && n.message) {
                        qe.Native.getInstance().onShareClick(h[e], {
                            shareType: e
                        }),
                        "anniversary" !== n.page || p.a.hasAccessToken() || p.a.ensureLogin(null, null, "anniversary.html?inner_from=login4share"),
                        e = parseInt(e, 10);
                        var a = Ke.getPageInfoByUrl(n.shareURL);
                        if (a && a.tkShareClick) {
                            var r = {
                                useExistsParams: !0,
                                op: "click",
                                event: "share_btn_clk",
                                page_name: a.getPageName(),
                                page_section: "icon_list",
                                page_element: h[e]
                            };
                            n.extra && (r = u.a.extend(r, n.extra.tkShareClickParams)),
                            d.a.trackingRecord(r)
                        }
                        var i = function() {
                            if (e == Xe.Weibo)
                                return $e.RedirectURI.Weibo
                        }()
                          , f = n.shareURLs[e] || n.shareURL;
                        e === Xe.WeChatTimelineImage && (f = c.a.buildURL({
                            from: "qrImg"
                        }, f, $e.shareDomain));
                        var m = n.thumbnailURL;
                        [Xe.WeChatSession, Xe.WeChatSessionApp].indexOf(e) >= 0 && (m = n.thumbnailURL4WeChatMsg || n.thumbnailURL);
                        var g = "JSShare";
                        if (s.b.isModuleVersion && s.b.Current === s.b.Android && (g = "AMShare"),
                        Xe.WeChatTimeline === e) {
                            var _ = n.timelineDomain.indexOf("http") > -1 ? n.timelineDomain : "http://" + n.timelineDomain;
                            if (f = c.a.buildURL({}, f, _),
                            n.useSubDirectoryURL) {
                                var v = f.match(/(?:http|https):\/\/(?:[\w\-]+(?:\.[\w\-]+)+)(?:\/?)(?:((?:[\w\-\.]+\/)*[\w\-\.]+)\.html)?\??/)
                                  , S = "";
                                if (v && v[1]) {
                                    S = v[1];
                                    var E = f.indexOf(S);
                                    if (E) {
                                        var C = u.a.getRandomString(8) + "/";
                                        f = f.slice(0, E) + C + f.slice(E)
                                    }
                                }
                            }
                            f = u.a.format(Ye.start, n.timelineAppId, encodeURIComponent(f))
                        }
                        var b = {
                            title: n.title,
                            desc: n.message,
                            image: n.imageURL,
                            thumbnail: m,
                            share_url: f,
                            options: n.template
                        };
                        n.mini_object_path && (b.mini_object_path = n.mini_object_path),
                        y.a.callNative(g, "callNativeShare", {
                            type: e,
                            redirect_uri: i,
                            share_params: b
                        }, function() {
                            "anniversary" !== n.page && t.shareCallback(e, !0),
                            u.a.call(o)
                        }, function(n) {
                            var a = A.a.error;
                            n = parseInt(n, 10);
                            var r = !1;
                            a && a.NativeUserCancel && n === a.NativeUserCancel.code && (r = !0),
                            t.shareCallback(e, !1, r)
                        }),
                        "anniversary" === n.page && t.shareCallback(e, !0)
                    }
                },
                shareCallback: function(e, t, n) {
                    qe.Native.getInstance().shareCallback(h[e], t ? Je.Success : n ? Je.Cancel : Je.Fail, {
                        shareType: e,
                        isSuccess: t
                    })
                },
                appear: function() {
                    var e = this;
                    if (!this.state.animating) {
                        r.isAnnv && (r.isAnnv = !p.a.isAB());
                        var t = document.getElementById("share-mask")
                          , n = document.getElementById("share-content")
                          , a = this.state.visible;
                        this.setState({
                            visible: !0,
                            animating: !0
                        });
                        var i = function() {
                            e.setState({
                                animating: !1
                            })
                        };
                        t && u.a.animate(t, {
                            start: {
                                x: t.style.opacity || 0
                            },
                            dest: {
                                x: r && r.opacity || 1
                            },
                            transFunc: function(e) {
                                this.style.opacity = e
                            }
                        }, 300, i),
                        n && u.a.animate(n, {
                            start: {
                                x: a ? 0 : n.offsetHeight
                            },
                            dest: {
                                x: 0
                            },
                            transFunc: function(e) {
                                this.style.webkitTransform = "translateY(" + Math.round(e) + "px)"
                            }
                        }, 300, i)
                    }
                },
                componentDidMount: function() {
                    this.show()
                },
                show: function(n) {
                    var r = this
                      , i = this;
                    if (s.b.Current,
                    s.b.Android,
                    s.b.isModuleVersion)
                        if (s.b.Current === s.b.IOS)
                            y.a.check("AMNavigator", "mask", function(e) {
                                e ? y.a.callNative("AMNavigator", "mask", {
                                    type: "web",
                                    props: {
                                        url: "app_share.html",
                                        opaque: !1,
                                        extra: {
                                            share_info: l(),
                                            directExpose: n
                                        }
                                    }
                                }) : i.appear()
                            });
                        else {
                            var o = {
                                backgroundImage: "url(" + ze + ")"
                            };
                            i.setState({
                                canShareToWeChatTimeline: e,
                                canShareToQQ: t,
                                canShareToWeibo: a,
                                html: function(e) {
                                    var t = (l() || {}).extra || {}
                                      , n = null;
                                    t.isRouletteAssist && t.assistLackPeople && (n = N.a.createElement("div", {
                                        className: "commercial-bargain-group-tip"
                                    }, N.a.createElement("p", null, "还差", N.a.createElement("b", null, t.assistLackPeople), "位好友助力，即可获得1次抽奖机会"), N.a.createElement("p", null, "快去邀请好友助力吧")));
                                    var a = t.isKnotClct ? N.a.createElement("div", {
                                        className: "knot-clct-hint"
                                    }, t.hint) : null
                                      , i = t.isActFreeGroup ? N.a.createElement("div", {
                                        className: "act-free-group"
                                    }, N.a.createElement("p", null, "邀请", N.a.createElement("b", null, " ", t.remainPayAmount, " "), "位好友支付", t.actMemberPrice, "元即可免费领取")) : null;
                                    return N.a.createElement("div", {
                                        style: {
                                            display: r.state.visible
                                        }
                                    }, N.a.createElement("div", {
                                        id: "share-mask",
                                        onClick: function(e) {
                                            return r.hide(!0, !0)
                                        }
                                    }, n, a, i), N.a.createElement("div", {
                                        id: "share-content",
                                        style: {
                                            display: r.state.showIcons
                                        }
                                    }, N.a.createElement("ul", null, N.a.createElement("li", {
                                        className: "wechat-share",
                                        onClick: function(e) {
                                            return r.share(1)
                                        }
                                    }, N.a.createElement("i", {
                                        className: "share-icon-base share-icon-wechat",
                                        style: o
                                    }), N.a.createElement("span", null, "微信好友")), N.a.createElement("li", {
                                        className: "wechattimeline-share",
                                        onClick: function(e) {
                                            return r.share(2)
                                        },
                                        style: {
                                            display: r.state.canShareToWeChatTimeline ? "" : "none"
                                        }
                                    }, N.a.createElement("i", {
                                        className: "share-icon-base share-icon-moments",
                                        style: o
                                    }), N.a.createElement("span", null, "朋友圈")), N.a.createElement("li", {
                                        className: "qq-share",
                                        onClick: function(e) {
                                            return r.share(4)
                                        },
                                        style: {
                                            display: r.state.canShareToQQ ? "" : "none"
                                        }
                                    }, N.a.createElement("i", {
                                        className: "share-icon-base share-icon-qq",
                                        style: o
                                    }), N.a.createElement("span", null, "QQ")), N.a.createElement("li", {
                                        className: "qqzone-share",
                                        onClick: function(e) {
                                            return r.share(5)
                                        },
                                        style: {
                                            display: r.state.canShareToQQ ? "" : "none"
                                        }
                                    }, N.a.createElement("i", {
                                        className: "share-icon-base share-icon-qqzone",
                                        style: o
                                    }), N.a.createElement("span", null, "QQ空间")), N.a.createElement("li", {
                                        onClick: function(e) {
                                            return r.share(3)
                                        },
                                        style: {
                                            display: r.state.canShareToWeibo ? "" : "none"
                                        }
                                    }, N.a.createElement("i", {
                                        className: "share-icon-base share-icon-sina",
                                        style: o
                                    }), N.a.createElement("span", null, "微博"))), N.a.createElement("p", {
                                        className: "share-btn",
                                        onClick: function(e) {
                                            return r.hide(!0, !0)
                                        }
                                    }, "取消")))
                                }
                            }, function(e) {
                                i.appear()
                            })
                        }
                    else
                        this.appear()
                },
                hide: function(e, t) {
                    var n = this;
                    if (this.setState({
                        html: function(e) {}
                    }),
                    !this.state.animating) {
                        var a = e ? 300 : 0
                          , r = document.getElementById("share-mask")
                          , i = document.getElementById("share-content");
                        this.setState({
                            animating: !0
                        });
                        var o = function() {
                            n.setState({
                                animating: !1,
                                visible: !1
                            }),
                            t && s.b.isModuleVersion && y.a.callNative("AMNavigator", "dismissMask")
                        };
                        r && u.a.animate(r, {
                            start: {
                                x: 1
                            },
                            dest: {
                                x: 0
                            },
                            transFunc: function(e) {
                                this.style.opacity = e
                            }
                        }, a, o),
                        i && u.a.animate(i, {
                            start: {
                                x: parseInt(function(e) {
                                    var t = {};
                                    return e && (t = window.getComputedStyle(e) || t),
                                    t
                                }(i).bottom, 10) || 0
                            },
                            dest: {
                                x: i.offsetHeight
                            },
                            transFunc: function(e) {
                                this.style.webkitTransform = "translateY(" + Math.round(e) + "px)"
                            }
                        }, a, o)
                    }
                },
                render: function() {
                    return N.a.createElement("div", null, this.state.html())
                }
            });
            return window.share = {
                getTimeLineShareDomain: function() {
                    var e = $e.shareDomains[Xe.WeChatTimeline];
                    return "string" == typeof e ? e : e[u.a.getSelfUID() % e.length]
                },
                getShareDomain: function(e) {
                    if (e === Xe.WeChatTimeline)
                        return this.getTimeLineShareDomain();
                    var t = [$e.shareDomain].concat($e.BeiTaiShareDomains || []);
                    return t[u.a.getSelfUID() % t.length]
                },
                getShareUrl: function(e, t) {
                    var n = $e.shareDomain;
                    return e.match(/group\d+.html/) && (n = this.getShareDomain(t)),
                    e = c.a.buildURL(null, e, n)
                },
                prepareShare_: function(e, t) {
                    var n = $e.shop.name + "商城"
                      , a = "风靡全国的拼单商城，优质商品新鲜直供，快来一起" + $e.shop.name + "吧"
                      , r = $e.shop.logo;
                    if ((null == (e = e || {}).title || e.title.length <= 0) && (e.title = n),
                    (null == e.message || e.message.length <= 0) && (e.message = a),
                    null == e.thumbnailURL || e.thumbnailURL.length <= 0)
                        e.thumbnailURL = r;
                    else {
                        var i = Ze.WaterMark.Default;
                        null != e.waterMark && e.waterMark.length >= 0 && (i = e.waterMark);
                        var o = e.thumbnailURL;
                        e.thumbnailURL = P.a.addWaterMark(o, i),
                        i === Ze.WaterMark.Default && (e.thumbnailURL4WeChatMsg = P.a.addWaterMark(o, Ze.WaterMark.WeChatMsg)),
                        e.thumbnailURL = P.a.addWaterMark(e.thumbnailURL, i)
                    }
                    e.thumbnailURL4WeChatMsg = e.thumbnailURL4WeChatMsg || e.thumbnailURL,
                    (null == e.shareURL || e.shareURL.length <= 0) && (e.shareURL = "index.html"),
                    (null == e.timelineMessage || e.timelineMessage.length <= 0) && (e.timelineMessage = e.message),
                    e.shareURL = c.a.buildURL({
                        code: null,
                        from: null,
                        isappinstalled: null,
                        at: null
                    }, c.a.fullURL(e.shareURL)),
                    e.shareURL = this.getShareUrl(e.shareURL);
                    var l = e.timelineShortURL || "";
                    if (l.length <= 0 && (l = c.a.buildURL({
                        _wv: 1,
                        _wvx: 10
                    }, e.shareURL, this.getTimeLineShareDomain())),
                    s.b.isWeChatPlatform()) {
                        if (null == window.wx)
                            return u.a.call(t, !1);
                        wx.onMenuShareAppMessage({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL4WeChatMsg,
                            link: c.a.buildURL({
                                _wv: 1,
                                _wvx: 10
                            }, e.shareURL),
                            type: "link",
                            success: function(t) {
                                u.a.call(e.appMessageShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.appMessageShareCancel)
                            }
                        }),
                        wx.onMenuShareTimeline({
                            title: e.timelineMessage,
                            imgUrl: e.thumbnailURL,
                            link: l,
                            success: function(t) {
                                u.a.call(e.timelineShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.timelineShareCancel)
                            }
                        }),
                        wx.onMenuShareQQ({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL,
                            link: c.a.buildURL({
                                _wv: 1,
                                sf_tag: "wechat",
                                _wvx: 10
                            }, e.shareURL, $e.shareDomains[Xe.QQChatSession]),
                            success: function(t) {
                                u.a.call(e.qqShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.qqShareCancel)
                            }
                        }),
                        wx.onMenuShareQZone({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL,
                            link: c.a.buildURL({
                                _wv: 1,
                                sf_tag: "wechat",
                                _wvx: 10
                            }, e.shareURL, $e.shareDomains[Xe.QQZone]),
                            success: function(t) {
                                u.a.call(e.qqZoneShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.qqZoneShareCancel)
                            }
                        }),
                        wx.onMenuShareWeibo({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL,
                            link: e.shareURL,
                            success: function(t) {
                                u.a.call(e.qqWeiboShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.qqWeiboShareCancel)
                            }
                        }),
                        u.a.call(t, !0)
                    } else if (s.b.isQQPlatform()) {
                        if (null == window.mqq)
                            return u.a.call(t, !1);
                        mqq.onMenuShareAppMessage({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL4WeChatMsg,
                            link: e.shareURL,
                            type: "link",
                            success: function(t) {
                                u.a.call(e.appMessageShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.appMessageShareCancel)
                            }
                        }),
                        mqq.onMenuShareTimeline({
                            title: e.timelineMessage,
                            imgUrl: e.thumbnailURL,
                            link: l,
                            success: function(t) {
                                u.a.call(e.timelineShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.timelineShareCancel)
                            }
                        }),
                        mqq.onMenuShareQQ({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL,
                            link: c.a.buildURL({
                                _wv: 1,
                                _wvx: 10
                            }, e.shareURL, $e.shareDomains[Xe.QQChatSession]),
                            success: function(t) {
                                u.a.call(e.qqShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.qqShareCancel)
                            }
                        }),
                        mqq.onMenuShareQzone({
                            title: e.title,
                            desc: e.message,
                            imgUrl: e.thumbnailURL,
                            link: c.a.buildURL({
                                _wv: 1,
                                _wvx: 10
                            }, e.shareURL, $e.shareDomains[Xe.QQZone]),
                            success: function(t) {
                                u.a.call(e.qqZoneShareSuccess)
                            },
                            cancel: function(t) {
                                u.a.call(e.qqZoneShareCancel)
                            }
                        })
                    } else
                        s.b.isWeiboPlatform() ? (C.changeTitle(e.title),
                        u.a.call(t, !0)) : s.b.isNativePlatform() || u.a.call(t, !0)
                },
                prepareShare: function(e, t) {
                    var n = this;
                    s.b.isWeChatPlatform() && !window.wxReady ? (window.wxAfterReady = window.wxAfterReady || [],
                    window.wxAfterReady.unshift(function() {
                        n.prepareShare__(e, t)
                    })) : s.b.isQQPlatform() && !window.qqReady ? (window.qqAfterReady = window.qqAfterReady || [],
                    window.qqAfterReady.unshift(function() {
                        n.prepareShare__(e, t)
                    })) : n.prepareShare__(e, t)
                },
                prepareShare___: function(n, i) {
                    var o = l();
                    e = o.forceShareToWeChatTimeline || !$e.shop.weChatTimelineShareDisabled,
                    s.b.isNativePlatform() && o.shareToWeChatTimelineInAppDisabled && (e = !1),
                    e = s.b.isNativePlatform() && (o.shareURL.match(/group\d+.html/) || o.shareURL.match(/act_group.html/)) && "1" === (o.extra || {}).showShareTimeline,
                    t = function() {
                        if (l().onlyWeChat)
                            return !1;
                        var e = s.b.getAppVersion();
                        return (s.b.Current !== s.b.IOS || 0 !== u.a.compareVersion(e, "2.0.8")) && (s.b.Current == s.b.IOS && u.a.compareVersion(e, "1.1.0") >= 0 || s.b.Current == s.b.Android && u.a.compareVersion(e, "1.1.0") >= 0)
                    }(),
                    a = !1,
                    r = o.extra || {},
                    i && u.a.call(i)
                },
                prepareShare__: function(e, t) {
                    var n = this
                      , a = {
                        userID: p.a.userID,
                        trackingRecord: d.a.trackingRecord,
                        shareDomain: $e.shareDomain,
                        shareDomains: $e.shareDomains,
                        imgShareDomain: $e.imgShareDomain,
                        beiTaiShareDomains: $e.BeiTaiShareDomains,
                        shop: $e.shop
                    };
                    s.b.isWeChatPlatform() ? qe.WeChat.getInstance(a).prepare(e, t) : s.b.isQQPlatform() ? qe.QQ.getInstance(a).prepare(e, t) : s.b.isWeiboPlatform() ? (C.changeTitle(e.title),
                    u.a.call(t, !0)) : s.b.isNativePlatform() ? qe.Native.getInstance(a).prepare(e, function(e) {
                        n.prepareShare___(qe.Native.getInstance().getShareInfo(), function() {
                            u.a.call(t, e)
                        })
                    }) : u.a.call(t, !0)
                },
                setupNativeShareButton: function() {
                    var e = document.createElement("div");
                    document.body.appendChild(e),
                    this.manuallyShowShareInstance = function() {
                        i ? i.show() : i = R.a.render(N.a.createElement(f, null), e)
                    }
                    ,
                    s.b.isNativeTabBarVersion ? y.a.callNative("JSUIControl", "setRightBarButtons", {
                        buttons: [{
                            icons: {
                                normal: s.b.isShareButtonV2 ? He : Fe
                            },
                            callback: function() {
                                i ? i.show() : i = R.a.render(N.a.createElement(f, null), e)
                            },
                            size: s.b.isShareButtonV2 ? 22 : null
                        }]
                    }) : !function() {
                        var e = s.b.getAppVersion();
                        return s.b.Current == s.b.IOS && u.a.compareVersion(e, "2.0.0") >= 0
                    }() ? y.a.callNative("JSShare", "registerShareCommand", {
                        command: "Share.appear()"
                    }) : y.a.callNative("JSUIControl", "setRightBarButtons", {
                        buttons: [{
                            icons: {
                                normal: s.b.isShareButtonV2 ? He : Fe
                            },
                            size: s.b.isShareButtonV2 ? 22 : null
                        }]
                    }, function() {
                        je.a.register("onRightBarButtonPress", function() {
                            i ? i.show() : i = R.a.render(N.a.createElement(f, null), e)
                        })
                    })
                },
                setSuccessFunc: function(e) {
                    o = e
                },
                canShareToQQ: t,
                canShareToWeibo: a,
                canShareToWeChatTimeline: e,
                showAppShare: function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    share.prepareShare(e, function() {});
                    var t = document.createElement("div");
                    document.body.appendChild(t),
                    i ? i.show() : i = R.a.render(N.a.createElement(f, {
                        shareInfo: e
                    }), t)
                },
                canShareWeChatTimelineNoSDK: function() {
                    var e = s.b.getAppVersion();
                    return s.b.Current !== s.b.IOS && (s.b.Current === s.b.Android ? u.a.compareVersion(e, "3.12.0") >= 0 : void 0)
                }
            }
        }()
          , tt = n("+qE3")
          , nt = n("Pn5d")
          , at = {
            SHOW: 0,
            HIDE: 1
        }
          , rt = {
            WK_TRY_FRESH: 0
        }
          , it = null;
        function ot() {
            this.pageStatus = at.SHOW,
            this.maxSize = 0
        }
        le.a.inherits(ot, tt.EventEmitter),
        ot.PageStatus = at,
        ot.EventType = rt,
        ot.prototype.init = function(e) {
            var t = this;
            e = e || {},
            this.maxSize = e.maxSize || this.maxSize,
            this.setMaxListeners(this.maxSize),
            window && window.addEventListener("pageshow", function() {
                t.onPageShow()
            })
        }
        ,
        ot.prototype.onPageShow = function() {
            this.pageStatus = at.SHOW,
            nt.a.isWKWebView && this.emit(rt.WK_TRY_FRESH)
        }
        ,
        ot.prototype.onPageHide = function() {
            this.pageStatus = at.HIDE
        }
        ,
        ot.getInstance = function() {
            return it || (it = new ot),
            it
        }
        ;
        var st = ot
          , ct = n("iCc5")
          , lt = n.n(ct)
          , ut = n("V7oC")
          , pt = n.n(ut)
          , dt = function() {
            function e(t) {
                lt()(this, e),
                t = t || {},
                this.schemeURL = t.schemeURL || "",
                this.universalLink = t.universalLink || "",
                this.launchType = t.launchType || 0,
                this.defaultTagID = "pdd-launch-node",
                this.env = {},
                this.checkBrowserEnv(),
                this.lock = !1
            }
            return pt()(e, [{
                key: "checkBrowserEnv",
                value: function() {
                    var e = this.env;
                    e.ua = (navigator.userAgent || navigator.vendor || window.opera || "").toLowerCase(),
                    e.isIOS = !!s.b.IOSSystemVersion,
                    e.isAndroid = /android|adr/.test(e.ua) && !/windows phone/.test(e.ua),
                    e.isIOS9Above = s.b.compareVersion(s.b.IOSSystemVersion, "9.0.0") >= 0,
                    e.hasIntentTest = /chrome|samsung/.test(e.ua),
                    e.noIntentTest = /360 aphone|weibo|windvane|ucbrowser/.test(e.ua),
                    e.canIntent = e.hasIntentTest && e.isAndroid && !e.noIntentTest,
                    e.isChrome = /(?:chrome|crios)\/([\d\.]+)/.test(e.ua),
                    e.isQQ = /qq\/|mqqbrowser\/[\d\.]+/.test(e.ua),
                    e.isChrome && (e.isWebView = /version\/[\d\.]+\s*chrome/.test(e.ua)),
                    e.isOriginalChrome = e.isAndroid && e.isChrome && e.isWebView,
                    this.show(I()(e))
                }
            }, {
                key: "open",
                value: function(e) {
                    var t = this;
                    return new r.a(function(n, a) {
                        t.lock = !0,
                        t.tryOpen(e),
                        t.poll(function(e) {
                            e ? n() : a()
                        })
                    }
                    )
                }
            }, {
                key: "poll",
                value: function(e) {
                    var t = function(t, n) {
                        if (t > 2500 || document.hidden || document.webkitHidden) {
                            var a = e;
                            e = null,
                            a && a(!0)
                        } else
                            n && e && e(!1)
                    }
                      , n = new Date
                      , a = 0
                      , r = setInterval(function() {
                        var e = new Date - n;
                        ++a >= 100 || e > 2500 ? (clearInterval(r),
                        t(e, !0)) : t(e, !1)
                    }, 20)
                }
            }, {
                key: "tryOpen",
                value: function(e) {
                    e = e || this.schemeURL;
                    var t = this.env || {};
                    if (this.show("url is " + e),
                    this.launchType)
                        switch (this.launchType) {
                        case 1:
                            this.tryOpenByTag(e);
                            break;
                        case 2:
                            this.tryOpenDirectly(e);
                            break;
                        case 3:
                            this.tryOpenByIframe(e)
                        }
                    else
                        t.isIOS ? this.tryOpenByTag(e) : t.isQQ ? this.tryOpenByTag(e) : t.isOriginalChrome ? this.tryOpenDirectly(e) : this.tryOpenByIframe(e)
                }
            }, {
                key: "tryOpenDirectly",
                value: function(e) {
                    this.show("tryOpenDirectly"),
                    window.location.href = e
                }
            }, {
                key: "tryOpenByIframe",
                value: function(e) {
                    this.show("tryOpenByIframe");
                    var t = document.createElement("iframe");
                    t.src = e,
                    t.style.display = "none",
                    document.body.appendChild(t)
                }
            }, {
                key: "tryOpenByTag",
                value: function(e) {
                    var t = this;
                    this.show("tryOpenByTag");
                    var n = document.getElementById(this.defaultTagID);
                    n || ((n = document.createElement("a")).id = this.defaultTagID,
                    n.style.display = "none",
                    document.body.appendChild(n),
                    n.onclick = function() {
                        t.show("clicked"),
                        window.location.href = e
                    }
                    ),
                    n.dispatchEvent(this.getCustomClickEvent())
                }
            }, {
                key: "getCustomClickEvent",
                value: function() {
                    var e = null;
                    return window.CustomEvent ? e = new window.CustomEvent("click",{
                        canBubble: !0,
                        cancelable: !0
                    }) : (e = document.createEvent("Event")).initEvent("click", !0, !0),
                    e
                }
            }, {
                key: "show",
                value: function(e) {
                    "development" === Object({
                        BROWSER: !0,
                        ISAVALON: !1,
                        BUNDLE_PLATFORM: "production"
                    }) && alert(e)
                }
            }]),
            e
        }()
          , ht = n("zRS3")
          , ft = h.a.getInstance()
          , mt = A.a.constant
          , gt = A.a.error
          , _t = (A.a.get("undefined" != typeof location ? location.host : ""),
        {
            guard: !1,
            hasPageScrolled: !1,
            setPageScrollPosition: function(e, t) {
                if ((e = e || {}).queries = e.queries || {},
                s.b.isModuleVersion || e.queries.sp || (e.queries.sp = _.default.getScrollTop(e.div)),
                "undefined" != typeof document) {
                    var n = document.querySelector("#nav-bar");
                    n && (e.queries.nbsl = n.scrollLeft)
                }
                c.a.buildURL(e.queries);
                l.a.replaceQuery(e.queries, t)
            },
            getPageScrollData: function() {
                return {
                    sp: parseInt(c.a.getParameter("sp"), 10) || 0,
                    itemIndex: parseInt(c.a.getParameter("item_index"), 10) || 0,
                    subjectScroll: c.a.getParameter("subject_scroll")
                }
            },
            initLogger: function() {
                var e = location.pathname
                  , t = e.indexOf(".html")
                  , n = e.substring(1, t);
                n.length <= 1 && (n = "index"),
                d.a.init(n)
            },
            prepare_: function(e, t, n) {
                var a = p.a.hasAccessToken();
                null == e && (e = {});
                var r = e.usePDDShare || !1
                  , i = e.pddShareConfig || {}
                  , h = ht.a.getInstance(u.a.extend({
                    shareManagerConfig: {
                        disableShare: e.disableShare,
                        noDefaultShare: e.noDefaultShare
                    }
                }, i));
                r && h.setup();
                var f = function(e, t) {
                    t.isSDKPrepare = !0,
                    e && h.prepareShare(t)
                }
                  , m = function() {
                    u.a.call(t)
                }
                  , _ = function() {
                    var t = e.shareInfo || {};
                    s.b.isWeChatPlatform() ? (m(),
                    se.prepareWeChatSDK(t, function(e) {
                        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        t = o()(t, n),
                        r ? (n.share && n.shareDomain && n.openAppID && (t.timelineDomain = n.shareDomain,
                        t.timelineAppId = n.openAppID),
                        f(e, t)) : e && !t.noDefaultShare && et.prepareShare(t),
                        _t.weChatGetAPPInstallStateAfterWxReady(function(e) {
                            var t = (e = e || {}).wxCheckPdd
                              , n = localStorage.getItem(mt.LocalStorageKey.WxCheckPdd);
                            parseInt(n, 10) !== parseInt(t, 10) && d.a.trackingRecord({
                                op: "event",
                                sub_op: "app_check",
                                uninstall_status: t
                            }),
                            localStorage.setItem(mt.LocalStorageKey.WxCheckPdd, t)
                        })
                    })) : s.b.isQQPlatform() ? (m(),
                    J.prepareQQSDK(t.forceShareToWeChatTimeline, function(e) {
                        r ? f(e, t) : e && !t.noDefaultShare && et.prepareShare(t)
                    })) : s.b.isNativePlatform() ? (r ? f(!0, t) : t.disableShare || et.prepareShare(t),
                    m()) : (r && f(!0, t),
                    m())
                }
                  , v = e.loginParams ? e.loginParams : {};
                if (e.requireLogin || !s.b.isWeChatPlatform() && !s.b.isQQPlatform() || (e.requireLogin = !0),
                a || !e.requireLogin || e.skipLogin)
                    s.b.isEmbeddedBrowser() && (c.a.getParameter("code") || c.a.getParameter("state")) && l.a.replaceURL(c.a.buildURL({
                        code: null,
                        state: null
                    })),
                    _();
                else if (s.b.isEmbeddedBrowser()) {
                    var S = s.b.isWeChatPlatform() ? mt.AuthorizationType.WeChat : s.b.isWeiboPlatform() ? mt.AuthorizationType.Weibo : s.b.isQQPlatform() ? mt.AuthorizationType.QQ : void 0;
                    p.a.login(S, null, _, function(e) {
                        g.default.showToast(gt.getMsgFromCode(e)),
                        "function" == typeof n && n()
                    }, null, !1, !1, v)
                } else
                    p.a.login(null, null, null, function() {
                        l.a.back()
                    }, null, !1, !1, v)
            },
            loadMeta: function(e) {
                if (s.b.isNativePlatform()) {
                    var t = function(t) {
                        var n = t || {};
                        m.a.init(n),
                        m.a.checkAndShowAppUpdate({
                            checkPasteboard: !0
                        }),
                        u.a.call(e)
                    };
                    Object(f.c)().then(t, function() {
                        return t()
                    })
                } else
                    u.a.call(e)
            },
            prepare: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = arguments[2]
                  , a = this;
                if (!a.guard) {
                    a.guard = !0,
                    a.initLogger();
                    var i = u.a.getCookieByName(mt.CookieKey.AccessToken)
                      , o = document.querySelector("#access-token-save");
                    if (o) {
                        var p = {};
                        i = o.dataset.at || "",
                        p[mt.CookieKey.AccessToken] = i.length > 0 ? i : null,
                        u.a.setCookie(p)
                    }
                    var d = localStorage.getItem("AccessToken") || "";
                    i.length > 0 && d !== i && u.a.saveToLocalStorage("AccessToken", i),
                    0 === i.length && u.a.saveToLocalStorage("AccessToken", null),
                    c.a.pageParseQuery(),
                    ft.init(null, {
                        isModuleVersion: s.b.isModuleVersion,
                        AppUtils: m.a,
                        pageProperty: e.pageProperty,
                        callback: function() {
                            l.a.replaceQuery({
                                page_id: ft.getPageID()
                            }),
                            a.loadMeta(function() {
                                a.setKeyParams({
                                    component_info: m.a.getHybridPackVersion(e && e.hybridPackName)
                                }),
                                (s.b.isNativePlatform() ? Object(f.e)() : r.a.reject()).then(function(e) {
                                    return e && 1 == +e.shown_type
                                }).catch(function() {
                                    return !1
                                }).then(function(t) {
                                    (!ft.hasIndividualPV() && !ft.isAppModal() && !t || e && e.isSkipPv) && a.setKeyParams(ft.getKeyParamsFromQuery(), !0)
                                })
                            })
                        }
                    }),
                    e.noDefaultTitle && !e.title || C.changeTitle(e.title || ft.getPageInfo().title || document.title),
                    s.b.isNativePlatform() ? (m.a.loadUserInfo(function() {
                        a.prepare_(e, t, n)
                    }),
                    m.a.setupPullReload(e.disablePullReload),
                    m.a.registerSceneNotification(e.regEvents)) : (s.b.isTinyNativePlatform() && m.a.registerSceneNotification(e.regEvents),
                    a.prepare_(e, t, n)),
                    v.a.initGlobal()
                }
            },
            doAfterJSApiReady: function(e) {
                s.b.isQQPlatform() ? window.qqAfterReady ? u.a.call(e) : (window.qqAfterReady = window.qqAfterReady || [],
                window.qqAfterReady.push(e)) : s.b.isWeChatPlatform() ? window.wxReady ? u.a.call(e) : (window.wxAfterReady = window.wxAfterReady || [],
                window.wxAfterReady.push(e)) : u.a.call(e)
            },
            setKeyParams: function(e, t) {
                m.a.onWebMounted && m.a.onWebMounted(),
                ft.setKeyParams(e),
                t && d.a && d.a.trackingRecord({
                    op: "pv"
                })
            },
            setBackButton: function(e, t, n) {
                s.b.isModuleVersion ? m.a.setBackButton(e, t, n) : u.a.call(n)
            },
            forwardForceContact: function(e, t, n) {
                s.b.isQQPlatform() ? J.qqForwardForceContact(e, t, n) : s.b.isWeChatPlatform() && se.weChatForwardForceContact(e, t, n)
            },
            checkInstalledApp: function(e, t, n) {
                var a = s.b.isAndroidWeChatPlatform()
                  , r = s.b.isIOSWeChatPlatform();
                a ? _t.weChatGetAPPInstallStateAfterWxReady(function(n) {
                    n.installed ? e() : t()
                }, function() {
                    t()
                }) : r && n && n.hasAppLogin ? e() : t()
            },
            checkInstalledAppV2: function(e, t, n) {
                var a = s.b.isWeChatPlatform()
                  , r = s.b.isQQPlatform();
                (a || r) && n && "1" === n.monthActive ? e() : t()
            },
            checkInstalledAppV3: function(e, t, n, a) {
                var r = n && n.hasAppContainMobile;
                n && n.isNewAppUser && r ? "function" == typeof e && e() : r && a ? "function" == typeof e && e() : "function" == typeof t && t()
            },
            launchPDDApp: function(e, t, n, a) {
                /*var r = "pinduoduo://com.xunmeng.pinduoduo/";
                if (s.b.Current === s.b.WeChat)
                    this.wechatLaunchPDDApp(e, t, n, a);
                else if (s.b.Current === s.b.Unknown || s.b.Current === s.b.QQ || s.b.Current === s.b.Weibo) {
                    var i = "";
                    if (e = e.replace(/^https?:\/\/[^\/]*\//, ""),
                    a) {
                        var o = encodeURIComponent(r + e);
                        i = "http://app.yangkeduo.com/universal-link?originalUrl=" + (encodeURIComponent("http://mobile.yangkeduo.com/") + a) + "&scheme=" + o
                    }
                    new dt({
                        schemeURL: "" + r + e,
                        universalLink: i
                    }).open().then(function() {
                        t && t()
                    }, function() {
                        n && n()
                    })
                } else
                    n && n()*/
            }
        });
        _t = u.a.extend(_t, C),
        _t = u.a.extend(_t, J),
        _t = u.a.extend(_t, et),
        _t = u.a.extend(_t, se);
        var vt = {};
        vt = _t = u.a.extend(_t, st);
        t.a = vt
    },
    "8Zyp": function(e, t, n) {
        "use strict";
        var a = n("SEkw")
          , r = n.n(a)
          , i = n("sk9p")
          , o = n.n(i)
          , s = n("oF3Q")
          , c = n.n(s)
          , l = n("JO7F")
          , u = n.n(l)
          , p = n("P2sY")
          , d = n.n(p)
          , h = n("14Xm")
          , f = n.n(h)
          , m = n("D3Ub")
          , g = n.n(m)
          , _ = n("4d7F")
          , v = n.n(_)
          , S = n("iCc5")
          , y = n.n(S)
          , A = n("V7oC")
          , E = n.n(A)
          , C = n("2vnA")
          , b = n("mG/U")
          , I = (n("q1tI"),
        n("17x9"))
          , T = n.n(I)
          , w = n("fhzG")
          , N = n.n(w)
          , k = n("b5fu")
          , R = n("xnWZ")
          , P = n("KbSy").default
          , D = {
            requestContext: T.a.instanceOf(P).isRequired,
            platform: T.a.object.isRequired
        }
          , L = N()({
            propTypes: k.a.extend({
                children: T.a.element.isRequired,
                context: T.a.shape(D)
            }, null),
            childContextTypes: D,
            getChildContext: function() {
                if (!this._childContext) {
                    var e = this.props
                      , t = e.req
                      , n = e.res
                      , a = e.context;
                    this._childContext = a || L.buildContext(t, n)
                }
                return this._childContext
            },
            render: function() {
                return this.props.children
            }
        });
        L.buildContext = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
              , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null
              , n = new P(e,t);
            return {
                requestContext: n,
                platform: Object(R.a)(n.userAgent, n.hostname)
            }
        }
        ;
        var O, M, U, W, x, G = L, B = n("rIj9");
        n.d(t, "a", function() {
            return F
        });
        var Q = function() {
            var e11=function e(t, n, a) {
                var r, i, s = this;
                return f.a.wrap(function(e) {
                    for (; ; )
                        switch (e.prev = e.next) {
                        case 0:
                            if (r = {
                                req: n.__req,
                                res: n.__res,
                                accessToken: a.accessToken
                            },
                            "function" != typeof t) {
                                e.next = 7;
                                break
                            }
                            return e.next = 4,
                            t(n, r, a);
                        case 4:
                            return i = e.sent,
                            Object(C.runInAction)(function() {
                                return d()(a, i)
                            }),
                            e.abrupt("return");
                        case 7:
                            return e.abrupt("return", v.a.all(c()(t).map(function() {
                                var e = g()(f.a.mark(function e(t) {
                                    var i, c, l = o()(t, 2), u = l[0], p = l[1];
                                    return f.a.wrap(function(e) {
                                        for (; ; )
                                            switch (e.prev = e.next) {
                                            case 0:
                                                return "function" == typeof p && (p = {
                                                    dump: !1,
                                                    loader: p
                                                }),
                                                i = p.loader,
                                                e.next = 4,
                                                v.a.resolve(i(n, r, a));
                                            case 4:
                                                c = e.sent,
                                                Object(C.runInAction)(function() {
                                                    p.dump ? d()(a, c) : a[u] = c
                                                });
                                            case 6:
                                            case "end":
                                                return e.stop()
                                            }
                                    }, e, s)
                                }));
                                return function(t) {
                                    return e.apply(this, arguments)
                                }
                            }())));
                        case 8:
                        case "end":
                            return e.stop()
                        }
                }, e, this)
            }
            var e = g()(f.a.mark(e11));
            window.paddFun1=Q;
            window.paddFun = function(){
                f.a.mark(e11);
            }
            console.log(f.a.mark);
            return function(t, n, a) {
                return e.apply(this, arguments)
            }
        }();
        
        function V(e, t, n, a) {
            n && r()(e, t, {
                enumerable: n.enumerable,
                configurable: n.configurable,
                writable: n.writable,
                value: n.initializer ? n.initializer.call(a) : void 0
            })
        }
        function q(e, t, n, a, r) {
            var i = {};
            return Object.keys(a).forEach(function(e) {
                i[e] = a[e]
            }),
            i.enumerable = !!i.enumerable,
            i.configurable = !!i.configurable,
            ("value"in i || i.initializer) && (i.writable = !0),
            i = n.slice().reverse().reduce(function(n, a) {
                return a(e, t, n) || n
            }, i),
            r && void 0 !== i.initializer && (i.value = i.initializer ? i.initializer.call(r) : void 0,
            i.initializer = void 0),
            void 0 === i.initializer && (Object.defineProperty(e, t, i),
            i = null),
            i
        }
        var F = (O = function() {
            function e() {
                y()(this, e),
                this.$axiosHttp = null,
                V(this, "isServerRendered", M, this),
                V(this, "isFinishInitLoading", U, this),
                V(this, "accessToken", W, this),
                V(this, "errorRedirectUrl", x, this)
            }
            var data1=[{
                key: "finishServerRender",
                value: function() {
                    this.finishInitLoading(),
                    this.isServerRendered = !0
                }
            }, {
                key: "finishInitLoading",
                value: function() {
                    this.isFinishInitLoading = !0
                }
            }, {
                key: "prepareClientData",
                value: function() {}
            }, {
                key: "dealError",
                value: function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                    if (e.handled)
                        return v.a.reject(e);
                    if ("string" == typeof e)
                        return console.warn("current error '" + e + "' is a string, please use Error instance"),
                        v.a.reject({
                            errorCode: e,
                            handled: !0
                        });
                    var t = e.error && (e.error.errorCode || e.error.error_code) || e.errorCode;
                    return v.a.reject({
                        handled: !0,
                        errorCode: void 0 === t ? "unknown" : t,
                        error: e,
                        alertText: Object(b.b)(t),
                        redirectUrl: this.errorRedirectUrl
                    })
                }
            }, {
                key: "initDataCallback",
                value: function(e) {
                    this.initServices(this.$axiosHttp);
                    var t = this.getDatasource();
                    return this.loadDatasource(t, e)
                }
            }, {
                key: "initClientData",
                value: function() {
                    var e = g()(f.a.mark(function e(t) {
                        var n, a;
                        return f.a.wrap(function(e) {
                            for (; ; )
                                switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0,
                                    n = G.buildContext(),
                                    a = n.requestContext,
                                    e.next = 4,
                                    a.fetchAccessToken();
                                case 4:
                                    return this.accessToken = e.sent,
                                    this.$axiosHttp = Object(B.a)({
                                        pageInfo: t
                                    }),
                                    e.next = 8,
                                    this.initDataCallback(a);
                                case 8:
                                    this.prepareClientData(),
                                    e.next = 14;
                                    break;
                                case 11:
                                    return e.prev = 11,
                                    e.t0 = e.catch(0),
                                    e.abrupt("return", this.dealError(e.t0));
                                case 14:
                                case "end":
                                    return e.stop()
                                }
                        }, e, this, [[0, 11]])
                    }));
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "initServerData",
                value: function() {
                    var e = g()(f.a.mark(function e(t, n) {
                        return f.a.wrap(function(e) {
                            for (; ; )
                                switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0,
                                    this.accessToken = n,
                                    this.$axiosHttp = Object(B.a)({
                                        req: t.__req,
                                        res: t.__res,
                                        accessToken: this.accessToken
                                    }),
                                    e.next = 5,
                                    this.initDataCallback(t);
                                case 5:
                                    this.finishServerRender(),
                                    e.next = 11;
                                    break;
                                case 8:
                                    return e.prev = 8,
                                    e.t0 = e.catch(0),
                                    e.abrupt("return", this.dealError(e.t0));
                                case 11:
                                case "end":
                                    return e.stop()
                                }
                        }, e, this, [[0, 8]])
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "fromJS",
                value: function(e, t) {
                    e && e.isServerRendered && (d()(this, e),
                    this.$axiosHttp = Object(B.a)({
                        pageInfo: t
                    }),
                    this.initServices(this.$axiosHttp))
                }
            }, {
                key: "loadDatasource",
                value: function() {
                    var e = g()(f.a.mark(function e(t, n) {
                        var a = this;
                        return f.a.wrap(function(e) {
                            for (; ; )
                                switch (e.prev = e.next) {
                                case 0:
                                    if (!Array.isArray(t)) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return", t.reduce(function(e, t) {
                                        return e.then(function() {
                                            return Q(t, n, a)
                                        })
                                    }, v.a.resolve()));
                                case 2:
                                    return e.abrupt("return", Q(t, n, this));
                                case 3:
                                case "end":
                                    return e.stop()
                                }
                        }, e, this)
                    }));
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                }()
            }, {
                key: "getDatasource",
                value: function() {
                    return []
                }
            }, {
                key: "initServices",
                value: function(e) {}
            }, {
                key: "toJSON",
                value: function() {
                    return Object(C.toJS)(this)
                }
            }];
            return E()(e, data1),
            e
        }(),
        M = q(O.prototype, "isServerRendered", [C.observable], {
            enumerable: !0,
            initializer: function() {
                return !1
            }
        }),
        U = q(O.prototype, "isFinishInitLoading", [C.observable], {
            enumerable: !0,
            initializer: function() {
                return !1
            }
        }),
        W = q(O.prototype, "accessToken", [C.observable], {
            enumerable: !0,
            initializer: function() {
                return ""
            }
        }),
        x = q(O.prototype, "errorRedirectUrl", [C.observable], {
            enumerable: !0,
            initializer: function() {
                return "/"
            }
        }),
        q(O.prototype, "finishServerRender", [C.action], u()(O.prototype, "finishServerRender"), O.prototype),
        q(O.prototype, "finishInitLoading", [C.action], u()(O.prototype, "finishInitLoading"), O.prototype),
        q(O.prototype, "prepareClientData", [C.action], u()(O.prototype, "prepareClientData"), O.prototype),
        q(O.prototype, "dealError", [C.action], u()(O.prototype, "dealError"), O.prototype),
        q(O.prototype, "initDataCallback", [C.action], u()(O.prototype, "initDataCallback"), O.prototype),
        q(O.prototype, "initClientData", [C.action], u()(O.prototype, "initClientData"), O.prototype),
        q(O.prototype, "initServerData", [C.action], u()(O.prototype, "initServerData"), O.prototype),
        q(O.prototype, "fromJS", [C.action], u()(O.prototype, "fromJS"), O.prototype),
        q(O.prototype, "loadDatasource", [C.action], u()(O.prototype, "loadDatasource"), O.prototype),
        O)
    },
    "8wto": function(e, t, n) {
        "use strict";
        (function(e) {
            function a(e) {
                return !(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) && /[^\x00-\x7F]/.test(e) ? function(e) {
                    return window.btoa(encodeURIComponent(e).replace(/%([0-9A-F]{2})/g, function(e, t) {
                        return String.fromCharCode("0x" + t)
                    }))
                }(e) : function(e) {
                    return window.btoa(e)
                }(e)
            }
            function r(e) {
                return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? function(e) {
                    return window.atob(e)
                }(e) : function(e) {
                    return decodeURIComponent(window.atob(e).split("").map(function(e) {
                        return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)
                    }).join(""))
                }(e)
            }
            n.d(t, "b", function() {
                return a
            }),
            n.d(t, "a", function() {
                return r
            })
        }
        ).call(this, n("tjlA").Buffer)
    },
    "9H87": function(e, t, n) {},
    "9vQ7": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return r
        });
        var a = function() {
            for (var e, t = [], n = 0; n < 256; n++) {
                e = n;
                for (var a = 0; a < 8; a++)
                    e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
                t[n] = e
            }
            return t
        }()
          , r = function(e, t) {
            e = function(e) {
                e = e.replace(/\r\n/g, "\n");
                for (var t = "", n = 0; n < e.length; n++) {
                    var a = e.charCodeAt(n);
                    a < 128 ? t += String.fromCharCode(a) : a > 127 && a < 2048 ? (t += String.fromCharCode(a >> 6 | 192),
                    t += String.fromCharCode(63 & a | 128)) : (t += String.fromCharCode(a >> 12 | 224),
                    t += String.fromCharCode(a >> 6 & 63 | 128),
                    t += String.fromCharCode(63 & a | 128))
                }
                return t
            }(e.toString()),
            "undefined" !== t && null !== t || (t = 0),
            t ^= -1;
            for (var n = 0; n < e.length; n++)
                t = t >>> 8 ^ a[255 & (t ^ e.charCodeAt(n))];
            return (-1 ^ t) >>> 0
        }
    },
    AGSb: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return u
        }),
        n.d(t, "b", function() {
            return p
        });
        var a = n("sk9p")
          , r = n.n(a)
          , i = n("oF3Q")
          , o = n.n(i)
          , s = n("P2sY")
          , c = n.n(s);
        function l(e) {
            return e.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent)
        }
        function u(e) {
            var t = {};
            return (document.cookie ? document.cookie.split("; ") : []).some(function(n) {
                var a = n.split("=")
                  , r = a.slice(1).join("=")
                  , i = l(a[0]);
                return r = l(r),
                t[i] = r,
                e === i
            }),
            e ? t[e] || "" : t
        }
        function p(e, t, n) {
            if (void 0 === t)
                return "";
            "number" == typeof (n = c()({
                path: "/"
            }, n)).maxAge && (n["max-age"] = String(n.maxAge),
            n.maxAge = !1),
            t = encodeURIComponent(t),
            e = encodeURIComponent(e);
            var a = o()(n).reduce(function(e, t) {
                var n = r()(t, 2)
                  , a = n[0]
                  , i = n[1];
                return i ? (e += "; " + a,
                !0 === i ? e : e += "=" + i.split(";")[0]) : e
            }, "");
            return document.cookie = e + "=" + t + a
        }
    },
    BNiH: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e = this
                      , t = e.props.opts.icon;
                    return f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill",
                        onClick: e.clickCancel.bind(e)
                    }, f.a.createElement("div", {
                        id: "confirm-shipment"
                    }, f.a.createElement("img", {
                        className: "close-button",
                        src: "//cdn.yangkeduo.com/assets/img/quit_button.png"
                    }), f.a.createElement("img", {
                        className: "head-icon",
                        src: t
                    }), f.a.createElement("div", {
                        className: "title"
                    }), f.a.createElement("div", {
                        className: "desc"
                    }, "APP里确认收货就有红包哦~"), f.a.createElement("div", {
                        className: "button"
                    }, f.a.createElement("div", {
                        className: "confirm-button",
                        onClick: e.props.confirmCallback
                    }, "去APP里确认收货"), f.a.createElement("div", {
                        className: "cancel-button",
                        onClick: e.props.hideCallback
                    }, "不了，现在就确认"))))
                }
            }]),
            t
        }(n("+zrp").a);
        t.default = m
    },
    BTIB: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e, t = this;
                    this.props.opts.title && (e = f.a.createElement("span", {
                        className: "title"
                    }, this.props.opts.title));
                    var n = [];
                    return this.props.opts.desc && this.props.opts.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("span", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        className: "jsalert-confirm_default_v3",
                        style: {
                            display: this.state.display
                        }
                    }, f.a.createElement("div", {
                        className: "bg-fill bg-fill2"
                    }), f.a.createElement("div", {
                        id: "confirm-default-v3"
                    }, f.a.createElement("div", {
                        className: "content-wrapper"
                    }, f.a.createElement("div", {
                        className: "detail",
                        id: "confirm-default-v3-detail"
                    }, f.a.createElement("div", {
                        className: "title"
                    }, e), f.a.createElement("div", {
                        className: "desc"
                    }, n)), f.a.createElement("div", {
                        className: "buttons buttons-confirm"
                    }, f.a.createElement("div", {
                        className: "button",
                        onClick: function(e) {
                            t.clickCancel(e)
                        }
                    }, this.props.opts.cancel || "取消"), f.a.createElement("div", {
                        className: "button",
                        onClick: function(e) {
                            t.clickConfirm(e)
                        }
                    }, this.props.opts.confirm || "确定")))))
                }
            }]),
            t
        }(n("+zrp").a);
        t.default = m
    },
    Bb3D: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("+zrp")
          , g = n("u16y")
          , _ = n("b5fu")
          , v = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "clickConfirm",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    _.a.call(this.props.confirmCallback, this.state.checkboxSelected)
                }
            }, {
                key: "render",
                value: function() {
                    var e = this
                      , t = this.props
                      , n = [];
                    return t.desc && t.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("li", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        className: "bg-fill",
                        style: {
                            display: this.state.display
                        }
                    }, f.a.createElement("div", {
                        className: "alert-coupon-send"
                    }, f.a.createElement("div", {
                        className: "alert-close",
                        onClick: function(t) {
                            return e.clickHide()
                        }
                    }), f.a.createElement("ul", {
                        className: "alert-coupon-send-desc"
                    }, n), f.a.createElement("p", {
                        className: "alert-coupon-send-confirm",
                        onClick: function(t) {
                            return e.clickConfirm()
                        }
                    })))
                }
            }]),
            t
        }(m.a);
        v.defaultProps = {
            img: g.a.getCDNImgURL("coupons/coupon_send_bg_v2.png"),
            desc: ["快给小伙伴们发红包", "自己也可以领取哦~"],
            confirm: "发红包"
        },
        t.default = v
    },
    Claq: function(e, t, n) {
        (t = e.exports = n("I1BE")(!1)).push([e.i, "._12E-os7a{position:fixed;width:.68rem;height:.68rem;border-radius:.09rem;top:50%;left:50%;text-align:center;color:#fff;font-size:.15rem;-webkit-transform:translateX(-50%);transform:translateX(-50%);margin-top:-.66rem;background-color:rgba(0,0,0,.7);z-index:999999999}._12E-os7a ._3qDziZT4{position:absolute;width:.25rem;height:.25rem;margin:auto;left:0;right:0;top:0;bottom:0;-webkit-animation:_2xy7tF4R 2.5s linear infinite;animation:_2xy7tF4R 2.5s linear infinite}._12E-os7a._3Ixv-gE7{width:1rem;height:auto;min-height:1rem;padding-top:.68rem;margin-top:-.82rem}._12E-os7a._3Ixv-gE7 ._3qDziZT4{width:.36rem;height:.36rem;margin-top:.18rem}@-webkit-keyframes _2xy7tF4R{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}@keyframes _2xy7tF4R{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}", ""]),
        t.locals = {
            spinner: "_12E-os7a",
            img: "_3qDziZT4",
            cuiSpinner: "_2xy7tF4R",
            hasContent: "_3Ixv-gE7"
        }
    },
    Ddkk: function(e, t, n) {
        var a = n("EDft")
          , r = n("Q8e5")
          , i = "string" == typeof a ? [[e.i, a, ""]] : a;
        (t = e.exports = a.locals || {})._getContent = function() {
            return i
        }
        ,
        t._getCss = function() {
            return "" + a
        }
        ,
        t._insertCss = function(e) {
            return r(i, e)
        }
    },
    E1Zf: function(e, t, n) {},
    EDft: function(e, t, n) {
        (t = e.exports = n("I1BE")(!1)).push([e.i, "._2wjRLJq4{z-index:11000;position:fixed;top:0;bottom:0;left:0;right:0;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}._2wjRLJq4 ._1NMf4I8K{-webkit-animation:_1RgVfm2R .3s;animation:_1RgVfm2R .3s;background:rgba(0,0,0,.8);border-radius:.08rem;padding:.14rem .16rem;max-width:2.29rem;text-align:center;overflow:hidden;line-height:.18rem;font-size:.15rem;color:#fff}@-webkit-keyframes _1RgVfm2R{0%{opacity:0}to{opacity:1}}@keyframes _1RgVfm2R{0%{opacity:0}to{opacity:1}}", ""]),
        t.locals = {
            container: "_2wjRLJq4",
            toast: "_1NMf4I8K",
            fadeIn: "_1RgVfm2R"
        }
    },
    EhKJ: function(e, t, n) {
        "use strict";
        var a = n("SJUw")
          , r = n.n(a)
          , i = {}
          , o = void 0;
        window.pinnotification && (o = window.pinnotification),
        i = window.pinnotification = function() {
            var e = {}
              , t = {}
              , n = 1;
            return {
                register: function(a, i, o, s) {
                    var c = function() {
                        null != o && o()
                    };
                    if (null == i)
                        return c();
                    var l = n++
                      , u = function() {
                        c()
                    };
                    return e[a] ? (e[a][l] = i,
                    t[l] = a,
                    u()) : (e[a] = {},
                    e[a][l] = i,
                    t[l] = a,
                    r.a.callNative("JSNotification", "register", {
                        name: a
                    }, function() {
                        u()
                    }, function() {
                        e[a] && e[a][l] && delete e[a][l],
                        delete t[l],
                        "function" == typeof s && s()
                    })),
                    l
                },
                unregister: function(n, a, i) {
                    var o = t[n]
                      , s = e[o];
                    if (null != s) {
                        delete s[n],
                        delete t[n];
                        var c = 0;
                        for (var l in s)
                            s.hasOwnProperty(l) && c++;
                        c <= 0 && (delete e[o],
                        r.a.callNative("JSNotification", "unregister", {
                            name: o
                        }, a, i))
                    } else
                        null != a && a()
                },
                send: function(e, t, n, a) {
                    r.a.callNative("JSNotification", "send", {
                        name: e,
                        payload: t
                    }, n, a)
                },
                message: function(t, n) {
                    o && "function" == typeof o.message && o.message(t, n);
                    var a = e[t];
                    null != a && setTimeout(function() {
                        for (var e in a)
                            a[e](n)
                    }, 0)
                }
            }
        }(),
        t.a = i
    },
    Fcpp: function(e, t, n) {
        "use strict";
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i)
          , s = n("EJiy")
          , c = n.n(s)
          , l = n("3OdE")
          , u = n("h3qu")
          , p = n("KoDT")
          , d = n("fkZF")
          , h = n("xJ31")
          , f = n("AGSb")
          , m = n("mj+i")
          , g = n("MpJ2")
          , _ = {
            TrackingChannels: ["src", "from", "campaign", "cid", "msgid"],
            TrackingEvent: {
                OpenAddress: "open_address",
                SkipAppGroup: "skip_app_group",
                AlertAppDownload: {
                    Show: "a_a_d_s",
                    Download: "a_a_d_d",
                    Close: "a_a_d_c"
                }
            },
            ReferPageKeys: ["refer_page_name", "refer_page_section", "refer_page_element", "refer_page_id"],
            ReferShareKeys: ["refer_share_id", "refer_share_uid", "refer_share_channel", "refer_share_form"],
            ReferShareMapShort: {
                _sid: "refer_share_id",
                _suid: "refer_share_uid",
                _sc: "refer_share_channel",
                _sf: "refer_share_form"
            }
        }
          , v = n("b9VB")
          , S = n("m7/H")
          , y = n.n(S)
          , A = n("uf4C")
          , E = n("hQH6")
          , C = n("YO3V")
          , b = n.n(C)
          , I = n("lSCD")
          , T = n.n(I)
          , w = n("Z0cm")
          , N = n.n(w)
          , k = n("3OWR")
          , R = n.n(k)
          , P = n("QkVN")
          , D = n.n(P)
          , L = A.a.getInstance()
          , O = l.a.constant;
        function M(e) {
            var t = e.stack.replace(/\n/gi, "").split(/\bat\b/).slice(0, 5).join("@").replace(/\?[^:]+/gi, "")
              , n = e.toString();
            return t.indexOf(n) < 0 && (t = n + "@" + t),
            t
        }
        function U() {
            var e = [];
            return function(t, n) {
                if (null != n && "object" === (void 0 === n ? "undefined" : c()(n))) {
                    if (e.indexOf(n) >= 0)
                        return;
                    e.push(n)
                }
                return n
            }
        }
        function W(e) {
            return e && e.replace(/(PDDAccessToken=|AccessToken=|"AccessToken":)\s*"?([^;,"]+)"?([;,]?\s*)/gi, function(e, t, n, a) {
                return "" + t + n.length + a
            })
        }
        function x(e) {
            var t = void 0
              , n = void 0;
            return e instanceof Error && (t = e.message,
            n = e.stack ? M(e) : ""),
            {
                error_msg: t,
                error_stack: n,
                Error: e
            }
        }
        y.a.remoteFetching = !1,
        y.a.extendToAsynchronousCallbacks();
        var G = function() {
            return [Date.now(), Object(d.a)(16)].join("")
        }
          , B = function() {
            Z.isCached || Q()
        }
          , Q = function() {
            var e = L.getReferPageQuery();
            Z.refer = e || {},
            Z.hasReferQuery = !!e && "{}" !== o()(e),
            Z.isCached = Z.hasReferQuery
        }
          , V = function(e, t) {
            var n = L.getPageName() || location.pathname;
            Y.statisfy && Y.statisfy("4.23.0", "4.22.0", "greaterThanEqual") && Object(g.i)("JSLogger", "log", {
                module: n,
                message: t,
                level: e
            })
        }
          , q = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , t = arguments[1];
            if (!(window.__ERROR_SAMPLE_RATE__ && -1 !== ["chat_error", "error", "real_error"].indexOf(e.op) && Math.random() > window.__ERROR_SAMPLE_RATE__)) {
                var n = Object(m.e)(window.location.search);
                e = R()({}, e, L.getKeyParams()),
                B(),
                e.log_id = e.log_id || G(),
                e.user_id = e.user_id || function() {
                    var e = localStorage.getItem(O.LocalStorageKey.UID) || "";
                    return e.toString().match(/[0-9]{10}/) ? e : (e ? parseInt(e, 36) : Object(f.a)(O.CookieKey.UID)) || 0
                }(),
                e.rk_tag = function() {
                    var e = Date.now()
                      , t = Object(d.a)(16);
                    return "" + e + t + Object(h.a)("" + e + t)
                }(),
                e.uin = e.uin || localStorage.getItem(O.LocalStorageKey.UIN) || Object(f.a)(O.CookieKey.UIN),
                e.cookie_fp = Object(f.a)("_nano_fp"),
                e.storage_fp = localStorage.getItem("_nano_fp"),
                e.app_id = e.app_id || (Y.platform === u.a.WeChat ? z.AppID.WeChat : Y.platform === u.a.Weibo ? z.AppID.Weibo : Y.platform === u.a.QQ ? Y.isNativePlatform ? z.AppID.QQ : z.AppID.QQConnect : "") || "",
                e.time = e.time || e.log_id.substring(0, 13),
                e.page_name = e.useExistsParams && e.page_name ? e.page_name : L.getPageName(),
                e.page_id = L.getPageID(),
                e.page_sn = L.getPageSN();
                var a = localStorage.getItem("WxCheckPdd");
                null !== a && (e.wx_check_pdd = parseInt(a, 10) || 0),
                D()(e, Z.refer);
                var r = L.getExtendTransferParameters();
                if (D()(e, r),
                ["pv", "click", "impr"].indexOf(e.op) >= 0) {
                    _.TrackingChannels.forEach(function(t) {
                        var a = "refer_channel_" + t;
                        e[a] = e[a] || n[t]
                    }),
                    _.ReferShareKeys.forEach(function(t) {
                        var a = e[t] || n[t] || n[t.slice(6)];
                        a && (e[t] = a)
                    });
                    var i = _.ReferShareMapShort;
                    for (var o in i) {
                        var s = e[o] || n[o];
                        s && (e[i[o]] = s)
                    }
                }
                if ("pv" === e.op) {
                    for (var c in n)
                        n.hasOwnProperty(c) && c && 0 === c.indexOf("_p_") && (e[c] = n[c]);
                    e.event = "page_show",
                    e.page_url = location.href
                }
                "1" === n.is_back && (e.is_back = "1"),
                e.refer_channel_msgid = e.refer_channel_msgid || n.msgid,
                delete e.useExistsParams,
                $ && $.length > 0 && (e = $.reduce(function(e, t, n, a) {
                    return t(e, n, a)
                }, e)),
                X.push(e),
                F(t)
            }
        }
          , F = function(e) {
            if (0 !== X.length) {
                for (var t = function() {
                    var e = X.pop();
                    "epv" === e.op ? n(e) : setTimeout(function() {
                        n(e)
                    }, 0)
                }; X.length > 0; )
                    t();
                e && (Y.isNativePlatform || Y.isTinyNativePlatform ? r.a.resolve().then(function() {
                    e()
                }) : setTimeout(e, 100))
            } else
                e && e();
            function n(e) {
                var t = z.loggingURL
                  , n = z.logRoutes || {};
                if (window.location && "https:" === window.location.protocol && (n = z.httpsLogRoutes,
                t = z.httpsLoggingURL),
                ["chat_error", "error", "real_error"].indexOf(e.op) < 0 ? (Y.isWeChatMiniProgram && !E.a.isGrey({
                    name: "nologMiniProgram"
                }) && (n = {},
                t = z.wxAppLoggingURL),
                Y.isQQMiniProgram && !E.a.isGrey({
                    name: "nologMiniProgram"
                }) && (n = {},
                t = z.qqAppLoggingURL)) : e.platform = Y.platform,
                null == e.impr_id) {
                    var a = n[((e = R()({}, ne, e || {})).ad || "ad" === e.routeKey) && ["click", "impr"].indexOf(e.op) >= 0 ? "ad" : e.op] || t;
                    delete e.routeKey,
                    window.navigator.sendBeacon && !Y.isNativePlatform && (e.support_beacon = 1);
                    var r = H(e)
                      , i = r.q
                      , s = r.entries;
                    if ("real_error" == e.op && (e.status_code && (e.payload ? e.payload.status_code = e.status_code : e.payload = {
                        status_code: e.status_code
                    },
                    delete e.status_code),
                    e.error_message && (e.error_msg = e.error_message,
                    delete e.error_message),
                    e.params && (e.payload ? e.payload.params = e.params : e.payload = {
                        params: e.params
                    },
                    delete e.params),
                    e.sub_op && (e.payload ? e.payload.sub_op = e.sub_op : e.payload = {
                        sub_op: e.sub_op
                    },
                    delete e.sub_op),
                    e.debug_url && (e.payload ? e.payload.debug_url = e.debug_url : e.payload = {
                        debug_url: e.debug_url
                    },
                    delete e.debug_url),
                    e.log_version = "1.0.0",
                    i = o()(e)),
                    Y.isNativePlatform || Y.isTinyNativePlatform) {
                        var c = Y.statisfy && Y.statisfy("4.45.0", "4.33.0", "greaterThanEqual") || Y.isTinyNativePlatform;
                        if (c && s.length > 0)
                            return void s.forEach(function(e) {
                                Object(g.i)("AMAnalytics", "send", {
                                    url: a,
                                    value: e
                                }).catch(function(e) {
                                    var t = x(e);
                                    console.error(W(o()(t, U())))
                                })
                            });
                        if (["chat_error", "error", "real_error"].indexOf(e.op) < 0 && c && r.oriParams)
                            return r.oriParams.use_AMAnalytics = 1,
                            void Object(g.i)("AMAnalytics", "send", {
                                url: a,
                                value: r.oriParams
                            }).catch(function(e) {
                                var t = x(e);
                                console.error(W(o()(t, U())))
                            });
                        Object(g.i)("JSNetwork", "request", {
                            method: "POST",
                            url: a,
                            headers: {
                                "Content-Type": "text/plain;charset=UTF-8"
                            },
                            data: i
                        }).catch(function(e) {
                            var t = x(e);
                            console.error(W(o()(t, U())))
                        })
                    } else {
                        if (window.navigator.sendBeacon && E.a.isGrey({
                            name: "UseBeaconReport"
                        }) && ["pv", "click", "impr"].indexOf(e.op) >= 0 && window.navigator.sendBeacon(a, i))
                            return;
                        try {
                            var l = void 0;
                            if (!window.XMLHttpRequest)
                                return;
                            (l = new XMLHttpRequest).open("POST", a, !0),
                            l.setRequestHeader("Content-Type", "text/plain;charset=UTF-8"),
                            l.withCredentials = !0,
                            l.send(i)
                        } catch (e) {}
                    }
                }
            }
        }
          , H = function(e) {
            var t = (e = e || {}).items;
            if ("string" == typeof t)
                try {
                    t = JSON.parse(t)
                } catch (e) {
                    console.log(e)
                }
            if (N()(e.items) && e.items.length > 0) {
                t = e.items,
                delete e.items;
                var n = t.map(function(t, n) {
                    t && !t.log_id && (t.log_id = G());
                    var a = R()({}, e, t);
                    return ["ad", "p_rec"].forEach(function(e, t) {
                        a[e] && (a[e] = K(a[e]))
                    }),
                    a
                })
                  , a = n.reduce(function(e, t) {
                    return "" + e + Object(m.b)(t) + "$"
                }, "");
                return {
                    q: a = a.slice(0, a.length - 1),
                    entries: n
                }
            }
            return e.items = K(e.items),
            {
                q: Object(m.b)(e),
                oriParams: j(e),
                entries: []
            }
        }
          , j = function(e) {
            if (b()(e)) {
                var t = {};
                for (var n in e)
                    "object" === c()(e[n]) ? t[n] = o()(e[n]) : t[n] = e[n];
                return t
            }
            return null
        }
          , K = function(e) {
            return e && "string" != typeof e ? o()(e) : e
        }
          , J = function() {
            var e = Date.now();
            window.addEventListener("load", function() {
                try {
                    var e = o()(ae() || {});
                    if (q({
                        op: "perf",
                        sub_op: "page_load",
                        value: e
                    }),
                    window.parent !== window) {
                        var t = document.referrer;
                        q({
                            op: "real_error",
                            page: "page been iframed by " + t,
                            error_message: "iframe_injected",
                            page_url: location.href
                        })
                    }
                } catch (e) {
                    console.log(e)
                }
                setTimeout(function() {
                    (new v.a).send()
                }, 0)
            }),
            Y.isNativePlatform || (void 0 !== document.hidden && window.addEventListener("visibilitychange", function() {
                document.hidden ? q({
                    op: "epv",
                    sub_op: "leave",
                    enter_time: e,
                    time: Date.now()
                }) : e = Date.now()
            }),
            window.addEventListener("unload", function() {
                q({
                    op: "epv",
                    sub_op: "leave",
                    enter_time: e,
                    close_time: Date.now()
                })
            }))
        }
          , Y = Object(p.a)()
          , z = l.a.get(location.host)
          , Z = {
            isCached: !1,
            hasReferQuery: !1,
            refer: {
                refer_page_id: null,
                refer_page_name: null,
                refer_page_section: null,
                refer_page_element: null
            }
        }
          , X = []
          , $ = []
          , ee = window.onerror;
        if (window.onerror = function(e, t, n, a, r) {
            if ("function" == typeof ee && !ee._raw) {
                var i = e;
                r && r.stack && (i = M(r)),
                function(e, t) {
                    return Object.prototype.toString.call(e) === "[object " + (t || "Object") + "]"
                }(i, "Event") && (i += i.type ? "--" + i.type + "--" + (i.target ? i.target.tagName + "::" + i.target.src : "") : ""),
                ee(i, t, n, a, r)
            }
        }
        ,
        y.a.report.subscribe(function(e) {
            var t = "";
            if (e && (t = e.name + ":" + e.message,
            e.stack && e.stack.length))
                for (var n = 0; n < e.stack.length; n++)
                    t += "@ " + e.stack[n].func + "(" + e.stack[n].url + ":" + e.stack[n].line + ":" + e.stack[n].column + ")";
            var a = location.search ? location.href + "&" + Object(m.b)({
                JS_ERROR: t
            }) : location.href + "?" + Object(m.b)({
                JS_ERROR: t
            });
            q({
                page: e ? e.name + " " + e.message + " " + o()(e.stack) : "no info",
                op: "real_error",
                page_url: location.href,
                debug_url: a
            })
        }),
        window.addEventListener("unhandledrejection", function(e) {
            var t = x(e.reason);
            q({
                page: "unhandledrejection reason:" + W(o()(t, U())),
                error_msg: t.error_msg,
                op: "real_error",
                page_url: location.href
            })
        }),
        location.search) {
            var te = Object(m.e)(location.search);
            te.JS_ERROR && console.error(te.JS_ERROR.replace(/\)@/g, "\n)@"))
        }
        var ne = {
            screen_width: window.screen.width,
            screen_height: window.screen.height,
            dpr: window.devicePixelRatio,
            app_version: "",
            platform: ""
        }
          , ae = function() {
            var e = window.performance
              , t = {
                page: {},
                api: []
            };
            if (e && e.timing) {
                var n = e.timing
                  , a = t.page;
                a.loadTime = n.loadEventStart - n.fetchStart,
                a.domReadyTime = n.domComplete - n.domInteractive,
                a.readyStart = n.fetchStart - n.navigationStart,
                a.lookupDomainTime = n.domainLookupEnd - n.domainLookupStart,
                a.requestTime = n.responseEnd - n.requestStart,
                a.initDomTreeTime = n.domInteractive - n.responseEnd
            }
            return t
        };
        ne.app_version = Y.version,
        ne.platform = Y.isTinyNativePlatform ? u.a.PddAndroid : Y.platform === u.a.MaJiaBaoAndroid ? u.a.Unknown : Y.platform;
        var re = {};
        re = {
            init: J,
            send: q,
            info: function(e) {
                V(2, e)
            },
            warn: function(e) {
                V(3, e)
            },
            error: function(e) {
                V(4, e)
            },
            sendPv: function(e, t) {
                e = R()({}, e, {
                    op: "pv"
                }),
                q(e)
            },
            addDefaultParams: function(e) {
                ne = R()({}, ne, e)
            },
            getLogID: G,
            isImprTester: function() {
                return !0
            },
            getImprID: function(e) {
                return G()
            },
            getImprTime: function() {
                return 1e3
            },
            initLogger: function() {
                J()
            },
            trackingRecord: function(e, t) {
                null == z.loggingURL || z.loggingURL.length <= 0 || q(e, t)
            },
            hasReferQuery: function() {
                return Z.isCached || B(),
                Z.hasReferQuery
            },
            updateCacheContextInfo: Q,
            isAdTrackingTester: function(e) {
                e
            },
            addMiddleware: function(e) {
                T()(e) ? $.push(e) : N()(e) && e.forEach(function(e) {
                    $.push(e)
                })
            }
        };
        t.a = re
    },
    HT1o: function(e, t, n) {},
    Hxbd: function(e, t, n) {
        "use strict";
        var a = void 0;
        a = n("KshE").default,
        t.a = a
    },
    IgcI: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("u/J7")
          , r = n("q1tI")
          , i = n.n(r)
          , o = n("SJUw")
          , s = n.n(o)
          , c = n("xnWZ");
        n("vMW4");
        var l = {}
          , u = document.createElement("div");
        u.innerHTML = n("4Agm");
        var p = u.firstChild;
        document.body.appendChild(p),
        l = {
            show: function(e, t) {
                var n = this
                  , a = document.querySelector(".pin-toast");
                if (null != a) {
                    void 0 !== t && null != t || (t = {});
                    var r = t.showDuration || 2e3;
                    a.innerHTML = e.replace(/\n/g, "<br/>"),
                    a.style.display = "inline-block",
                    a.style.opacity = 0,
                    d.fadeIn(a, {
                        duration: 300,
                        complete: function() {
                            r >= 0 && setTimeout(function() {
                                n.hide(function() {
                                    null != t.complete && t.complete()
                                })
                            }, r)
                        }
                    })
                }
            },
            hide: function(e) {
                var t = document.querySelector(".pin-toast");
                null != t && d.fadeOut(t, {
                    duration: 300,
                    complete: function() {
                        t.style.display = "none",
                        null != e && e()
                    }
                })
            }
        };
        var d = {
            fadeIn: function(e, t) {
                void 0 !== t && null != t || (t = {});
                var n = 0;
                this.animate_({
                    duration: t.duration,
                    step: function(t) {
                        n += t,
                        e.style.opacity = n
                    },
                    complete: t.complete
                })
            },
            fadeOut: function(e, t) {
                void 0 !== t && null != t || (t = {});
                var n = 1;
                this.animate_({
                    duration: t.duration,
                    step: function(t) {
                        n -= t,
                        e.style.opacity = n
                    },
                    complete: t.complete
                })
            },
            animate_: function(e) {
                var t = this;
                void 0 !== e && null != e || (e = {}),
                null == e.duration && (e.duration = 300),
                null == e.easing && (e.easing = function(e) {
                    return t.easing_.linear(e)
                }
                ),
                e.lastProgress = e.easing(0);
                var n = Date.now()
                  , a = setInterval(function() {
                    var t = Date.now() - n
                      , r = e.easing(Math.min(1, t / e.duration))
                      , i = r - e.lastProgress;
                    null != e.step && e.step(i),
                    r >= 1 && (clearInterval(a),
                    null != e.complete && e.complete()),
                    e.lastProgress = r
                }, 1e3 / 24)
            },
            easing_: {
                linear: function(e) {
                    return e
                }
            }
        }
          , h = l
          , f = n("b5fu")
          , m = n("3OdE")
          , g = n("i8i4")
          , _ = n.n(g)
          , v = n("u16y")
          , S = n("ii9O")
          , y = n("19V+")
          , A = n("fhzG")
          , E = n.n(A)
          , C = m.a.constant
          , b = "refresh"
          , I = "wait"
          , T = ["多多粉们太热情了，服务器需要休息一下，请稍后重试~", "多多体力还没有回复，请稍后重试~"]
          , w = "刷新"
          , N = "{0} s";
        n("2aGa");
        var k = E()({
            getInitialState: function() {
                return {
                    style: {
                        display: "none"
                    },
                    buttonLabel: "",
                    imgUrl: v.a.getCDNImgURL("jsalert/delay_load_icon.png"),
                    defaultButtonStyle: "button",
                    buttonStyle: "button",
                    seconds: 0
                }
            },
            getDefaultProps: function() {
                return {
                    seconds: 0,
                    visible: !1
                }
            },
            componentWillMount: function() {
                this.init()
            },
            componentDidMount: function() {
                this.countDown()
            },
            init: function() {
                var e = null !== localStorage.getItem(C.LocalStorageKey.ShowAlertDelayLoad) ? 1 : 0;
                f.a.saveToLocalStorage(C.LocalStorageKey.ShowAlertDelayLoad, "1");
                var t = this.props;
                this.setState({
                    desc: T[e],
                    seconds: t.seconds,
                    buttonLabel: t.seconds <= 0 ? w : f.a.format(N, t.seconds),
                    buttonStyle: t.seconds <= 0 ? b : I
                }),
                t.visible && this.show()
            },
            show: function() {
                this.setState({
                    style: {
                        display: "block"
                    }
                }),
                a.default.disableScroll()
            },
            hide: function() {
                this.setState({
                    style: {
                        display: "none"
                    }
                }),
                a.default.enableScroll(),
                S.a.reload()
            },
            componentWillReceiveProps: function(e) {
                !1 === e.visible && this.hide(),
                !0 === e.visible && this.show()
            },
            countDown: function() {
                var e = void 0;
                --this.state.seconds <= 0 ? e = w : (e = f.a.format(N, this.state.seconds),
                setTimeout(this.countDown, 1e3));
                var t = this.state.seconds <= 0 ? b : I;
                t = [this.state.defaultButtonStyle, t].join(" "),
                y.a.hide(),
                this.setState({
                    buttonStyle: t,
                    buttonLabel: e
                })
            },
            clickRefresh: function(e) {
                e.stopPropagation(),
                this.state.seconds > 0 || (this.hide(),
                S.a.reload())
            },
            render: function() {
                return i.a.createElement("div", {
                    style: this.state.style
                }, i.a.createElement("div", {
                    className: "bg-fill"
                }), i.a.createElement("div", {
                    id: "delay-load"
                }, i.a.createElement("img", {
                    className: "head-icon",
                    src: this.state.imgUrl
                }), i.a.createElement("div", {
                    className: "desc"
                }, this.state.desc), i.a.createElement("div", {
                    className: this.state.buttonStyle,
                    onClick: this.clickRefresh
                }, this.state.buttonLabel)))
            }
        })
          , R = {
            viewLoaded: !1,
            seconds: 0,
            visible: !1,
            show: function() {
                this.visible = !0
            },
            hide: function() {
                this.visible = !1
            },
            load: function(e) {
                e = e || {},
                this.seconds = e.seconds,
                this.visible = !0,
                this.viewLoaded || (_.a.render(i.a.createElement(k, {
                    seconds: this.seconds,
                    visible: this.visible
                }), document.body),
                this.viewLoaded = !0)
            }
        }
          , P = n("Yz+Y")
          , D = n.n(P)
          , L = n("iCc5")
          , O = n.n(L)
          , M = n("V7oC")
          , U = n.n(M)
          , W = n("FYw3")
          , x = n.n(W)
          , G = n("mRg0")
          , B = n.n(G)
          , Q = n("17x9")
          , V = n.n(Q);
        "undefined" != typeof window && n("q0Ap");
        var q = a.default
          , F = function(e) {
            function t(e) {
                O()(this, t);
                var n = x()(this, (t.__proto__ || D()(t)).call(this, e));
                return n.state = {
                    isVisible: !0
                },
                n.close = n.close.bind(n),
                n
            }
            return B()(t, e),
            U()(t, [{
                key: "componentDidMount",
                value: function() {
                    !this.props.noDisablePullReload && c.b.isNativePlatform() && s.a.callNative("JSUIControl", "disablePullReload"),
                    this.props.noDisableScroll || q.disableScroll(this.props.disableScrollExceptionId)
                }
            }, {
                key: "close",
                value: function() {
                    !this.props.noDisablePullReload && c.b.isNativePlatform() && s.a.callNative("JSUIControl", "enablePullReload"),
                    this.props.noDisableScroll || q.enableScroll(),
                    this.setState({
                        isVisible: !1
                    }),
                    this.props.onClose && this.props.onClose()
                }
            }, {
                key: "render",
                value: function() {
                    var e = this
                      , t = {
                        display: this.state.isVisible ? "" : "none",
                        zIndex: this.props.fixedContainerZIndex || ""
                    }
                      , n = i.a.Children.map(this.props.children, function(t) {
                        return i.a.cloneElement(t, {
                            close: e.close
                        })
                    });
                    return i.a.createElement("div", {
                        className: "modal-popup",
                        style: t
                    }, i.a.createElement("div", {
                        className: "modal-popup-content " + this.props.verticalAlignClass
                    }, n), i.a.cloneElement(this.props.backdropElement, {
                        close: this.close
                    }))
                }
            }]),
            t
        }(i.a.Component);
        F.propTypes = {
            onClose: V.a.func,
            noDisablePullReload: V.a.bool,
            noDisableScroll: V.a.bool,
            disableScrollExceptionId: V.a.string,
            backdropElement: V.a.element,
            fixedContainerZIndex: V.a.number,
            verticalAlignClass: V.a.string
        };
        var H = F;
        "undefined" != typeof window && n("20zl");
        var j = function(e) {
            function t(e) {
                O()(this, t);
                var n = x()(this, (t.__proto__ || D()(t)).call(this, e));
                return n.state = {},
                n.onOkButtonClick = n.onOkButtonClick.bind(n),
                n
            }
            return B()(t, e),
            U()(t, [{
                key: "onOkButtonClick",
                value: function() {
                    var e = this.props.onOk;
                    this.props.close && this.props.close(),
                    e && e()
                }
            }, {
                key: "render",
                value: function() {
                    var e = this.props
                      , t = e.okButtonLabel
                      , n = void 0 === t ? "确定" : t
                      , a = e.title
                      , r = void 0 === a ? "" : a
                      , o = e.text
                      , s = void 0 === o ? "" : o;
                    return i.a.createElement("div", {
                        className: "default-alert-content-wrapper"
                    }, i.a.createElement("div", {
                        className: "detail",
                        id: "alert-default-v3-detail"
                    }, !!r && i.a.createElement("div", {
                        className: "title"
                    }, r), !!s && i.a.createElement("div", {
                        className: "desc"
                    }, s)), i.a.createElement("div", {
                        className: "buttons"
                    }, i.a.createElement("div", {
                        className: "button",
                        onClick: this.onOkButtonClick
                    }, n)))
                }
            }]),
            t
        }(i.a.Component);
        function K(e) {
            return i.a.createElement("div", {
                className: "default-alert-bg-fill"
            })
        }
        function J(e) {
            return i.a.createElement(H, {
                onClose: e.onClose,
                fixedContainerZIndex: 10002,
                disableScrollExceptionId: "alert-default-v3-detail",
                backdropElement: i.a.createElement(K, null)
            }, i.a.createElement(j, e))
        }
        J.propTypes = {
            onOk: V.a.func,
            title: V.a.oneOfType([V.a.string, V.a.element]),
            text: V.a.oneOfType([V.a.string, V.a.element]),
            okButtonLabel: V.a.oneOfType([V.a.string, V.a.element])
        };
        var Y = J;
        "undefined" != typeof window && n("20zl");
        var z = function(e) {
            function t(e) {
                O()(this, t);
                var n = x()(this, (t.__proto__ || D()(t)).call(this, e));
                return n.state = {},
                n.onConfirmButtonClick = n.onConfirmButtonClick.bind(n),
                n.onCancelButtonClick = n.onCancelButtonClick.bind(n),
                n
            }
            return B()(t, e),
            U()(t, [{
                key: "onConfirmButtonClick",
                value: function() {
                    var e = this.props.onConfirm;
                    this.props.close && this.props.close(),
                    e && e()
                }
            }, {
                key: "onCancelButtonClick",
                value: function() {
                    var e = this.props.onCancel;
                    this.props.close && this.props.close(),
                    e && e()
                }
            }, {
                key: "render",
                value: function() {
                    var e = this.props
                      , t = e.confirmButtonLabel
                      , n = void 0 === t ? "确定" : t
                      , a = e.cancelButtonLabel
                      , r = void 0 === a ? "取消" : a
                      , o = e.title
                      , s = void 0 === o ? "" : o
                      , c = e.text
                      , l = void 0 === c ? "" : c;
                    return i.a.createElement("div", {
                        className: "default-confirm-content-wrapper"
                    }, i.a.createElement("div", {
                        className: "detail",
                        id: "confirm-default-v3-detail"
                    }, !!s && i.a.createElement("div", {
                        className: "title"
                    }, s), !!l && i.a.createElement("div", {
                        className: "desc"
                    }, l)), i.a.createElement("div", {
                        className: "buttons buttons-confirm"
                    }, i.a.createElement("div", {
                        className: "button",
                        onClick: this.onCancelButtonClick
                    }, r), i.a.createElement("div", {
                        className: "button",
                        onClick: this.onConfirmButtonClick
                    }, n)))
                }
            }]),
            t
        }(i.a.Component);
        function Z(e) {
            return i.a.createElement("div", {
                className: "default-confirm-bg-fill"
            })
        }
        function X(e) {
            return i.a.createElement(H, {
                onClose: e.onClose,
                fixedContainerZIndex: 10002,
                disableScrollExceptionId: "confirm-default-v3-detail",
                backdropElement: i.a.createElement(Z, null)
            }, i.a.createElement(z, e))
        }
        X.propTypes = {
            onConfirm: V.a.func,
            onCancel: V.a.func,
            title: V.a.oneOfType([V.a.string, V.a.element]),
            text: V.a.oneOfType([V.a.string, V.a.element]),
            confirmButtonLabel: V.a.oneOfType([V.a.string, V.a.element]),
            cancelButtonLabel: V.a.oneOfType([V.a.string, V.a.element])
        };
        var $ = X;
        function ee(e) {
            var t = e
              , n = (t.type,
            t.props);
            var a = document.createElement("div")
              , r = null;
            return document.body.appendChild(a),
            e = i.a.cloneElement(e, {
                onClose: function() {
                    n.onClose && n.onClose(),
                    r || (r = setTimeout(function() {
                        _.a.unmountComponentAtNode(a),
                        document.body.removeChild(a),
                        a = null
                    }, 0))
                }
            }),
            {
                componentReference: _.a.render(e, a)
            }
        }
        var te = m.a.constant
          , ne = {
            showToast: function(e, t) {
                e.length <= 0 || (c.b.isNativePlatform() ? s.a.callNative("JSAlert", "toast", {
                    message: e
                }) : h.show(e, {
                    showDuration: t
                }))
            },
            showAlert: function(e, t, n, a, r) {
                c.b.isModuleVersion ? s.a.callNative("JSAlert", "showAlert", {
                    text: e,
                    title: a || "",
                    ok_label: n || "确定"
                }, t) : setTimeout(function() {
                    alert(e),
                    f.a.call(t)
                }, 0)
            },
            showAlert2: function(e) {
                var t = e.text
                  , n = e.title
                  , a = e.onOk
                  , r = e.okButtonLabel;
                c.b.isModuleVersion ? s.a.callNative("JSAlert", "showAlert", {
                    text: t,
                    title: n || "",
                    ok_label: r || "确定"
                }, a) : this.showAlertPopup({
                    title: n,
                    text: t,
                    onOk: a,
                    okButtonLabel: r
                })
            },
            showConfirm: function(e, t, n, a, r, i) {
                c.b.isModuleVersion ? s.a.callNative("JSAlert", "showAlert", {
                    text: e,
                    title: i || "",
                    ok_label: a || "确定",
                    cancel_label: r || "取消"
                }, function(e) {
                    0 == e.index ? f.a.call(t) : f.a.call(n)
                }) : setTimeout(function() {
                    confirm(e) ? f.a.call(t) : f.a.call(n)
                }, 0)
            },
            showConfirm2: function(e) {
                var t = e.title
                  , n = e.text
                  , a = e.onConfirm
                  , r = e.onCancel
                  , i = e.confirmButtonLabel
                  , o = e.cancelButtonLabel;
                c.b.isModuleVersion ? s.a.callNative("JSAlert", "showAlert", {
                    title: t || "",
                    text: n || "",
                    ok_label: i || "确定",
                    cancel_label: o || "取消"
                }, function(e) {
                    0 == e.index ? f.a.call(a) : f.a.call(r)
                }) : this.showConfirmPopup({
                    title: t,
                    text: n,
                    onConfirm: a,
                    onCancel: r,
                    confirmButtonLabel: i,
                    cancelButtonLabel: o
                })
            },
            showAlertPopup: function(e) {
                var t = e.title
                  , n = e.text
                  , a = e.onOk
                  , r = e.okButtonLabel;
                ee(i.a.createElement(Y, {
                    title: t,
                    text: n,
                    onOk: a,
                    okButtonLabel: r
                }))
            },
            showConfirmPopup: function(e) {
                var t = e.title
                  , n = e.text
                  , a = e.onConfirm
                  , r = e.onCancel
                  , o = e.confirmButtonLabel
                  , s = e.cancelButtonLabel;
                ee(i.a.createElement($, {
                    title: t,
                    text: n,
                    onConfirm: a,
                    onCancel: r,
                    confirmButtonLabel: o,
                    cancelButtonLabel: s
                }))
            },
            delayLoad: function(e) {
                var t = Date.now();
                if (null == e) {
                    var n = localStorage.getItem(te.LocalStorageKey.DelayLoadTimestamp);
                    null != n && (n = parseInt(n, 10)) > t && (e = parseInt((n - t) / 1e3, 10))
                }
                return null != e && (f.a.saveToLocalStorage(te.LocalStorageKey.DelayLoadTimestamp, Math.floor(t + 1e3 * e).toString()),
                this.showDelayLoad(e),
                !0)
            },
            showDelayLoad: function(e) {
                R.load({
                    seconds: e
                })
            },
            showJSAlert: function(e, t, a, r, i, o) {
                var s = n("VdQI");
                setTimeout(function() {
                    s.load({
                        type: e,
                        confirmCallback: t,
                        cancelCallback: a,
                        hideCallback: r,
                        options: i || {},
                        isUnique: o
                    })
                }, 0)
            },
            showJSPrompt: function(e, t, a, r, i, o) {
                n("6qKh").load({
                    type: e,
                    confirmCallback: t,
                    cancelCallback: a,
                    hideCallback: r,
                    options: i || {},
                    isUnique: o
                })
            }
        };
        "undefined" != typeof window && n("HT1o");
        var ae = function(e) {
            function t(e) {
                O()(this, t);
                var n = x()(this, (t.__proto__ || D()(t)).call(this, e));
                return n.close = n.close.bind(n),
                n
            }
            return B()(t, e),
            U()(t, [{
                key: "close",
                value: function() {
                    this.props.doClickClose && this.props.close && this.props.close()
                }
            }, {
                key: "render",
                value: function() {
                    return i.a.createElement("div", {
                        className: "modal-popup-backdrop",
                        onClick: this.close
                    })
                }
            }]),
            t
        }(i.a.Component)
          , re = {};
        re = {
            disableScroll: a.default.disableScroll,
            enableScroll: a.default.enableScroll,
            disableScrollNew: a.default.disableScrollNew,
            enableScrollNew: a.default.enableScrollNew,
            onWindowResize: a.default.onWindowResize,
            delayLoad: ne.delayLoad.bind(ne),
            showToast: ne.showToast,
            showAlert: ne.showAlert,
            showAlert2: ne.showAlert2,
            showAlertPopup: ne.showAlertPopup,
            showConfirm: ne.showConfirm,
            showConfirm2: ne.showConfirm2.bind(ne),
            showConfirmPopup: ne.showConfirmPopup,
            showJSAlert: ne.showJSAlert,
            showJSPrompt: ne.showJSPrompt,
            renderPopup: ee,
            toast: h,
            ModalPopup: H,
            ModalPopupBackdrop: ae
        };
        t.default = re
    },
    JH3l: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("Yz+Y")
          , o = n.n(i)
          , s = n("iCc5")
          , c = n.n(s)
          , l = n("V7oC")
          , u = n.n(l)
          , p = n("FYw3")
          , d = n.n(p)
          , h = n("mRg0")
          , f = n.n(h)
          , m = n("q1tI")
          , g = n.n(m)
          , _ = function(e) {
            function t(e) {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).call(this, e))
            }
            return f()(t, e),
            u()(t, [{
                key: "render",
                value: function() {
                    var e = this
                      , t = void 0
                      , n = 0 !== r()(e.props.opts).length ? e.props.opts : e.props;
                    n.title && (t = g.a.createElement("p", {
                        className: "title"
                    }, n.title));
                    var a = [];
                    n.desc && n.desc.forEach(function(e, t) {
                        a.push(g.a.createElement("p", {
                            className: "desc",
                            key: t
                        }, e))
                    });
                    var i = g.a.createElement("div", null);
                    return "none" !== this.state.display && (i = g.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill"
                    }, g.a.createElement("div", {
                        id: "confirm-default-v3"
                    }, g.a.createElement("div", {
                        className: "content-wrapper"
                    }, g.a.createElement("div", {
                        className: "detail",
                        id: "confirm-default-v3-detail"
                    }, t, a), g.a.createElement("div", {
                        className: "buttons buttons-confirm"
                    }, g.a.createElement("div", {
                        className: "button",
                        onClick: function(t) {
                            e.clickCancel(t)
                        }
                    }, n.cancel), g.a.createElement("div", {
                        className: "button",
                        onClick: function(t) {
                            e.clickConfirm(t)
                        }
                    }, n.confirm)))))),
                    i
                }
            }]),
            t
        }(n("+zrp").a);
        _.defaultProps = {
            desc: ["您未关注拼多多公众号，无法更新资料哦~"],
            confirm: "我知道了",
            cancel: "取消"
        },
        t.default = _
    },
    "Jn+H": function(e, t, n) {
        "use strict";
        t.a = {
            WeChatSession: 1,
            WeChatTimeline: 2,
            Weibo: 3,
            QQChatSession: 4,
            QQZone: 5,
            TencentWeibo: 6,
            WeChatSessionApp: 7,
            WeChatTimelineImage: 8,
            WeChatTimelineImageWithNoSDK: 9,
            WeChatSessionImage: 10,
            QQChatSessionImage: 11,
            QQZoneImage: 12,
            WeiboImage: 13,
            Friends: 14,
            WechatBigImage: 15
        }
    },
    K4Ed: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("b5fu")
          , g = function(e) {
            function t(e) {
                o()(this, t);
                var n = u()(this, (t.__proto__ || r()(t)).call(this, e));
                return n.state = {
                    display: "",
                    inputValue: ""
                },
                n.show = n.show.bind(n),
                n.close = n.close.bind(n),
                n.confirm = n.confirm.bind(n),
                n.handleChange = n.handleChange.bind(n),
                n
            }
            return d()(t, e),
            c()(t, [{
                key: "confirm",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    this.ui.enableScroll();
                    var t = this.props.opts && this.props.opts.validator || null
                      , n = this.state.inputValue.replace(/\s+/g, "");
                    t && t(n) && (this.close(),
                    m.a.call(this.props.confirmCallback, n))
                }
            }, {
                key: "departMobile",
                value: function(e) {
                    var t = e;
                    return (t = t.split("")).length > 3 && " " !== t[3] && t.splice(3, 0, " "),
                    t.length > 8 && " " !== t[8] && t.splice(8, 0, " "),
                    t.join("")
                }
            }, {
                key: "close",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    this.setState({
                        display: "none"
                    }),
                    this.ui.enableScroll(),
                    m.a.call(this.props.hideCallback)
                }
            }, {
                key: "componentDidMount",
                value: function() {
                    this.ui = n("IgcI"),
                    this.ui.disableScroll()
                }
            }, {
                key: "render",
                value: function() {
                    return null
                }
            }, {
                key: "handleChange",
                value: function(e) {
                    this.setState({
                        inputValue: this.departMobile(e.target.value)
                    })
                }
            }, {
                key: "show",
                value: function() {
                    this.setState({
                        display: ""
                    }),
                    this.ui.disableScroll()
                }
            }]),
            t
        }(f.a.Component)
          , _ = n("u16y")
          , v = n("xnWZ")
          , S = function(e) {
            function t(e) {
                o()(this, t);
                var n = u()(this, (t.__proto__ || r()(t)).call(this, e));
                return n.handleFocus = n.handleFocus.bind(n),
                n.handleBlur = n.handleBlur.bind(n),
                n
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e = this.props
                      , t = e.opts
                      , n = t.title ? f.a.createElement("p", {
                        className: "title"
                    }, t.title) : ""
                      , a = null;
                    return "none" !== this.state.display && (a = f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill"
                    }, f.a.createElement("div", {
                        id: "prompt-default"
                    }, f.a.createElement("div", {
                        className: "close-button",
                        onClick: this.close
                    }, f.a.createElement("img", {
                        src: e.closeButton
                    })), f.a.createElement("div", {
                        className: "content-wrapper"
                    }, f.a.createElement("div", {
                        className: "detail",
                        id: "prompt-default-detail"
                    }, n, f.a.createElement("input", {
                        type: "tel",
                        maxLength: "13",
                        placeholder: t.placeholder,
                        value: this.state.inputValue,
                        onChange: this.handleChange,
                        onFocus: this.handleFocus,
                        onBlur: this.handleBlur
                    })), f.a.createElement("div", {
                        className: "buttons buttons-confirm"
                    }, f.a.createElement("div", {
                        className: "button",
                        onClick: this.confirm
                    }, e.confirm)))))),
                    a
                }
            }, {
                key: "handleFocus",
                value: function() {
                    document.body.classList.add("f-pf"),
                    v.b.IOSSystemVersion && m.a.compareVersion(v.b.IOSSystemVersion, "10.0.2") <= 0 && document.getElementById("prompt-default").classList.add("f-btm0")
                }
            }, {
                key: "handleBlur",
                value: function() {
                    document.body.classList.remove("f-pf"),
                    v.b.IOSSystemVersion && m.a.compareVersion(v.b.IOSSystemVersion, "10.0.2") <= 0 && document.getElementById("prompt-default").classList.remove("f-btm0"),
                    v.b.IOSSystemVersion && this.confirm()
                }
            }]),
            t
        }(g);
        S.defaultProps = {
            confirm: "确认",
            closeButton: _.a.getCDNImgURL("jsalert/alert_app_download_close_v2.png")
        };
        t.default = S
    },
    KbSy: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("tWR7")
          , u = n("b5fu")
          , p = n("ouH+")
          , d = function() {
            function e() {
                o()(this, e)
            }
            return e.prototype.fetchAccessToken = function() {
                return r.a.resolve(p.a.getAccessToken())
            }
            ,
            e.prototype.tryFetchAccessToken = function() {
                return r.a.resolve(p.a.getAccessToken())
            }
            ,
            e.prototype.setCookie = function(e, t, n) {
                var a;
                u.a.setCookie(((a = {})[e] = {
                    value: t,
                    msec: n
                },
                a))
            }
            ,
            c()(e, [{
                key: "pathname",
                get: function() {
                    return location.pathname
                }
            }, {
                key: "queries",
                get: function() {
                    return l.a.pageParseQuery()
                }
            }, {
                key: "userAgent",
                get: function() {
                    return navigator.userAgent
                }
            }, {
                key: "hostname",
                get: function() {
                    return location.hostname
                }
            }, {
                key: "cookies",
                get: function() {
                    var e = u.a.getCookies();
                    for (var t in e)
                        e[t]instanceof Array && (e[t] = e[t][0]);
                    return e
                }
            }]),
            e
        }();
        t.default = d
    },
    KoDT: function(e, t, n) {
        "use strict";
        var a = n("ODRq")
          , r = n.n(a)
          , i = n("Yz+Y")
          , o = n.n(i)
          , s = n("iCc5")
          , c = n.n(s)
          , l = n("V7oC")
          , u = n.n(l)
          , p = n("FYw3")
          , d = n.n(p)
          , h = n("mRg0")
          , f = n.n(h)
          , m = n("h3qu")
          , g = n("1/kQ")
          , _ = /micromessenger\/([^\s]+)\s*/i
          , v = {
            WeChatAndroid: "wechat_android",
            WeChatIOS: "wechat_ios",
            WeChatUnknown: "wechat_unknown"
        };
        var S = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "wechatVersion",
                get: function() {
                    return Object(m.d)(this.cache, "wechatVersion", function() {
                        var e = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "").match(_);
                        return e && e[1] || ""
                    }(this.ua))
                }
            }, {
                key: "wechatPlatform",
                get: function() {
                    return Object(m.d)(this.cache, "wechatPlatform", function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                        return -1 !== (e = e.toUpperCase()).indexOf("ANDROID") ? v.WeChatAndroid : -1 !== e.indexOf("IPHONE") || -1 !== e.indexOf("IPAD") || -1 !== e.indexOf("ITOUCH") ? v.WeChatIOS : v.WeChatUnknown
                    }(this.ua))
                }
            }, {
                key: "isSupportHistoryAPI",
                get: function() {
                    return Object(m.d)(this.cache, "isSupportHistoryAPI", Object(m.c)(this.wechatVersion, "6.5.1") > 0)
                }
            }, {
                key: "isPureWeChatPlatform",
                get: function() {
                    return this.platform === m.a.WeChat
                }
            }, {
                key: "isWeChatMiniProgram",
                get: function() {
                    return this.platform === m.a.WxApp
                }
            }, {
                key: "isWeChatPlatform",
                get: function() {
                    return this.platform === m.a.WeChat || this.platform === m.a.WxApp
                }
            }, {
                key: "isAndroidWeChatPlatform",
                get: function() {
                    return this.isWeChatPlatform && this.wechatPlatform === v.WeChatAndroid
                }
            }, {
                key: "isIOSWeChatPlatform",
                get: function() {
                    return this.isWeChatPlatform && this.wechatPlatform === v.WeChatIOS
                }
            }, {
                key: "isEmbeddedBrowser",
                get: function() {
                    return this.isWeChatPlatform
                }
            }, {
                key: "isWeChatPayAvailable",
                get: function() {
                    return this.isWeChatPlatform
                }
            }, {
                key: "isSupportWechatFloatingWindow",
                get: function() {
                    return Object(m.d)(this.cache, "isSupportWechatFloatingWindow", Object(m.c)(this.wechatVersion, "6.6.7") > 0)
                }
            }, {
                key: "isShowSMAlertPlatform",
                get: function() {
                    var e = this;
                    return Object(m.d)(this.cache, "isShowSMAlertPlatform", !!e.isIOSWeChatPlatform || !!(e.isAndroidWeChatPlatform && Object(m.c)(e.wechatVersion, "6.5.6") >= 0))
                }
            }]),
            t
        }(g.a)
          , y = n("3INx")
          , A = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "isQQPlatform",
                get: function() {
                    return this.platform === m.a.QQ || this.platform === m.a.QQApp
                }
            }, {
                key: "isPureQQPlatform",
                get: function() {
                    return this.platform === m.a.QQ
                }
            }, {
                key: "isQQMiniProgram",
                get: function() {
                    return this.platform === m.a.QQApp
                }
            }, {
                key: "isEmbeddedBrowser",
                get: function() {
                    return this.isQQPlatform
                }
            }, {
                key: "isQQPayAvailable",
                get: function() {
                    return this.isQQPlatform
                }
            }, {
                key: "isWeChatPayAvailable",
                get: function() {
                    return this.isQQPlatform
                }
            }]),
            t
        }(g.a)
          , E = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "isWeiboPlatform",
                get: function() {
                    return this.platform === m.a.Weibo
                }
            }, {
                key: "isEmbeddedBrowser",
                get: function() {
                    return this.isWeiboPlatform
                }
            }, {
                key: "isAliPayAvailable",
                get: function() {
                    return !0
                }
            }]),
            t
        }(g.a)
          , C = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "isWeChatPayAvailable",
                get: function() {
                    return Object(m.d)(this.cache, "isWeChatPayAvailable", Object(m.j)(this.ua))
                }
            }, {
                key: "isAliPayAvailable",
                get: function() {
                    return !0
                }
            }]),
            t
        }(g.a)
          , b = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "isMajiabaoNativePlatform",
                get: function() {
                    return this.platform === m.a.MaJiaBaoAndroid
                }
            }]),
            t
        }(C)
          , I = function(e) {
            function t() {
                return c()(this, t),
                d()(this, (t.__proto__ || o()(t)).apply(this, arguments))
            }
            return f()(t, e),
            u()(t, [{
                key: "isTinyNativePlatform",
                get: function() {
                    return this.platform === m.a.PDDTinyAndorid
                }
            }, {
                key: "version",
                get: function() {
                    return Object(m.d)(this.cache, "version", Object(m.e)(this.ua, m.a.PddAndroid))
                }
            }]),
            t
        }(C);
        n.d(t, "b", function() {
            return N
        }),
        n.d(t, "a", function() {
            return k
        });
        var T = []
          , w = new r.a;
        function N() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            if (w.has(e))
                return w.get(e);
            var t = void 0;
            switch (Object(m.f)(e)) {
            case m.a.PddAndroid:
            case m.a.PddIOS:
                t = new y.b(e);
                break;
            case m.a.QQ:
            case m.a.QQApp:
                t = new A(e);
                break;
            case m.a.Weibo:
                t = new E(e);
                break;
            case m.a.WxApp:
            case m.a.WeChat:
                t = new S(e);
                break;
            case m.a.MaJiaBaoAndroid:
                t = new b(e);
                break;
            case m.a.PDDTinyAndorid:
                t = new I(e);
                break;
            default:
                t = new C(e)
            }
            return function(e, t) {
                if (T.push(e),
                w.set(e, t),
                T.length > 10) {
                    var n = T.shift();
                    w.delete(n)
                }
            }(e, t),
            t
        }
        function k() {
            return N(window.navigator.userAgent)
        }
    },
    KshE: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("iCc5")
          , r = n.n(a)
          , i = n("FYw3")
          , o = n.n(i)
          , s = n("mRg0")
          , c = n.n(s)
          , l = n("3OdE")
          , u = function() {
            function e(t) {
                r()(this, e)
            }
            return e.prototype.get = function() {
                return this.requestData("GET")
            }
            ,
            e.prototype.post = function() {
                return this.requestData("POST")
            }
            ,
            e.prototype.requestData = function() {
                this.dealPath(),
                this.dealParams(),
                this.dealCookies(),
                this.dealHeaders()
            }
            ,
            e.prototype.process = function(e) {
                return e
            }
            ,
            e.prototype.dealPath = function() {}
            ,
            e.prototype.dealHeaders = function() {}
            ,
            e.prototype.dealParams = function() {}
            ,
            e.prototype.dealCookies = function() {}
            ,
            e
        }()
          , p = n("Ec79")
          , d = n.n(p)
          , h = n("/O6k")
          , f = h.a.apiRequest.bind(h.a)
          , m = function(e) {
            function t(n) {
                r()(this, t);
                var a = o()(this, e.call(this, n));
                return a.params = n.params || {},
                a.noAuthentication = n.noAuthentication || !1,
                a.useNewAPI = n.useNewAPI || !1,
                a.skipDefaultErrorHandling = n.skipDefaultErrorHandling || !1,
                a.retryDisabled = n.retryDisabled || !1,
                a.staticDisabled = n.staticDisabled || !1,
                a.host = window.location.hostname,
                a
            }
            return c()(t, e),
            t.prototype.requestData = function(e) {
                this.dealPath(),
                this.dealParams();
                var t = this;
                if ("GET" === e) {
                    var n = [];
                    for (var a in t.params)
                        t.params.hasOwnProperty(a) && n.push([a, t.params[a]].join("="));
                    n.length && (t.path.indexOf("?") > -1 ? t.path = [t.path, n.join("&")].join("&") : t.path = [t.path, n.join("&")].join("?")),
                    t.params = null
                }
                return new d.a(function(n, a) {
                    f(e, t.path, t.params, function(e) {
                        var a = t.process(e);
                        n(a)
                    }, function(e, t) {
                        a({
                            errorCode: e,
                            data: t
                        })
                    }, t.noAuthentication, t.useNewAPI, t.skipDefaultErrorHandling, t.retryDisabled, t.staticDisabled)
                }
                )
            }
            ,
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this);
                var t = l.a.get(location.hostname);
                this.apiHost = t.apiDomain,
                this.path = t.api[this.name]
            }
            ,
            t
        }(u);
        t.default = m
    },
    M24Y: function(e, t, n) {
        "use strict";
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("17x9")
          , g = n.n(m)
          , _ = n("i8i4")
          , v = n.n(_)
          , S = function(e) {
            function t(e) {
                o()(this, t);
                var n = u()(this, (t.__proto__ || r()(t)).call(this, e));
                return n.el = document.createElement("div"),
                n
            }
            return d()(t, e),
            c()(t, [{
                key: "componentDidMount",
                value: function() {
                    this.container.appendChild(this.el)
                }
            }, {
                key: "componentWillUnmount",
                value: function() {
                    this.container.removeChild(this.el)
                }
            }, {
                key: "render",
                value: function() {
                    return v.a.createPortal(this.props.children, this.el)
                }
            }, {
                key: "container",
                get: function() {
                    return this.props.getContainer && this.props.getContainer() || document.body
                }
            }]),
            t
        }(h.PureComponent);
        S.propTypes = {
            getContainer: g.a.func
        },
        n.d(t, "a", function() {
            return y
        });
        var y = function(e) {
            function t() {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).apply(this, arguments))
            }
            return d()(t, e),
            c()(t, [{
                key: "componentDidMount",
                value: function() {
                    var e = this;
                    this.timeoutId = setTimeout(function() {
                        e.props.onTimeout && e.props.onTimeout(),
                        e.timeoutId = 0
                    }, 1e3 * this.props.duration)
                }
            }, {
                key: "componentWillUnmount",
                value: function() {
                    this.timeoutId && clearTimeout(this.timeoutId)
                }
            }, {
                key: "render",
                value: function() {
                    var e = this.props
                      , t = e.children
                      , n = e.PortalComponent
                      , a = e.PortalComponentProps;
                    return n ? f.a.createElement(n, a, t) : t
                }
            }]),
            t
        }(h.PureComponent);
        y.defaultProps = {
            duration: 2,
            PortalComponent: S
        },
        y.propTypes = {
            onTimeout: g.a.func,
            duration: g.a.number,
            PortalComponent: g.a.elementType,
            PortalComponentProps: g.a.object
        }
    },
    MpJ2: function(e, t, n) {
        "use strict";
        n.d(t, "j", function() {
            return g
        }),
        n.d(t, "i", function() {
            return _
        }),
        n.d(t, "c", function() {
            return v
        }),
        n.d(t, "f", function() {
            return S
        }),
        n.d(t, "n", function() {
            return y
        }),
        n.d(t, "d", function() {
            return A
        }),
        n.d(t, "q", function() {
            return E
        }),
        n.d(t, "p", function() {
            return C
        }),
        n.d(t, "m", function() {
            return b
        }),
        n.d(t, "r", function() {
            return I
        }),
        n.d(t, "g", function() {
            return T
        }),
        n.d(t, "o", function() {
            return w
        }),
        n.d(t, "l", function() {
            return N
        }),
        n.d(t, "k", function() {
            return k
        }),
        n.d(t, "b", function() {
            return R
        }),
        n.d(t, "e", function() {
            return P
        }),
        n.d(t, "s", function() {
            return D
        }),
        n.d(t, "a", function() {
            return L
        }),
        n.d(t, "h", function() {
            return O
        }),
        n.d(t, "t", function() {
            return M
        });
        var a = n("gDS+")
          , r = n.n(a)
          , i = n("4d7F")
          , o = n.n(i)
          , s = n("KoDT")
          , c = n("h3qu")
          , l = n("SJUw")
          , u = n.n(l)
          , p = void 0
          , d = void 0
          , h = void 0
          , f = void 0;
        p = Object(s.b)(window.navigator.userAgent),
        d = p.version,
        h = c.a.PddIOS === p.platform,
        f = c.a.PddAndroid === p.platform || c.a.PDDTinyAndorid === p.platform;
        var m = {
            env: "请检查当前环境，该接口需要在原生App环境中使用。"
        };
        function g(e) {
            u.a.decodeFunctions(e)
        }
        function _(e, t) {
            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null
              , a = arguments[3]
              , r = arguments[4];
            if (h || f) {
                var i = f && a ? a : h && r ? r : "";
                if (i && Object(c.c)(d, i) < 0) {
                    var s = "请检查App版本号，该接口最小支持版本号：" + i + "。";
                    return console.warn(s),
                    o.a.reject(new Error(s))
                }
                return new o.a(function(a, r) {
                    u.a.callNative(e, t, n, a, function(a, i) {
                        var o = new Error("callNative " + e + " " + t + " error: " + i);
                        o.errorCode = i,
                        o.params = n,
                        o.data = a,
                        o.toJSON = function() {
                            return {
                                errorCode: this.errorCode,
                                params: this.params,
                                data: this.data
                            }
                        }
                        ,
                        r(o)
                    })
                }
                )
            }
            return console.warn(m.env),
            o.a.reject(new Error(m.env))
        }
        function v() {
            return _("JSMeta", "get")
        }
        function S() {
            return _("JSStorage", "getPasteboard")
        }
        function y(e) {
            var t = e.key
              , n = e.value;
            try {
                n = r()(n)
            } catch (e) {
                return o.a.reject(new Error("setNativeStorage接口参数value值序列化失败"))
            }
            return _("JSStorage", "set", {
                key: t,
                value: n
            })
        }
        function A(e) {
            return _("JSStorage", "get", e).then(function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                if (void 0 !== e.value)
                    try {
                        return JSON.parse(e.value)
                    } catch (e) {
                        throw new Error("getNativeStorage接口value值序列化失败")
                    }
                return e
            })
        }
        function E(e) {
            return _("JSUIControl", "setTitle", e)
        }
        function C(e) {
            return _("JSUIControl", "setRichTitle", e)
        }
        function b(e) {
            return _("JSUIControl", "setBackButton", e)
        }
        function I() {
            return _("JSUIControl", (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                enable: !0
            }).enable ? "enablePullReload" : "disablePullReload", null, "4.1.0", "4.1.0")
        }
        function T() {
            return _("AMNavigator", "referPageContext")
        }
        function w(e) {
            return _("AMNavigator", "setPageContext", e)
        }
        function N(e) {
            return _("AMAgreement", "sign", {
                type: e.type,
                params: {
                    sign_url: e.url
                }
            })
        }
        function k() {
            return _("WebScene", "onWebMounted", null, "4.27.0", "4.27.0")
        }
        function R() {
            return _("WebScene", "getExtra")
        }
        function P() {
            return _("WebScene", "getPageShownType", null, "4.20.0", "4.20.0")
        }
        function D() {
            return _("JSKeyboard", "showKeyboard", null, "4.56.0", "4.56.0")
        }
        function L(e) {
            return _("PDDCaptchaAuth", "verifyResult", e)
        }
        function O() {
            return _("AMUser", "info")
        }
        function M(e) {
            return _("WebScene", "showRetryPage", e, "4.18.0", "4.18.0")
        }
    },
    Pgmh: function(e, t, n) {},
    Pn5d: function(e, t, n) {
        "use strict";
        var a = "undefined" != typeof window
          , r = {
            IOS_DEVICE_WEBVIEW_TYPES: {
                SAFARI: "SAFARI",
                UIWEBVIEW_LIKE_SAFARI: "UIWEBVIEW_LIKE_SAFARI",
                WKWEBVIEW_LIKE_SAFARI: "WKWEBVIEW_LIKE_SAFARI",
                UIWEBVIEW: "UIWEBVIEW",
                WKWEBVIEW: "WKWEBVIEW"
            },
            getIOSDeviceWebviewType: function() {
                if (!a)
                    return !1;
                if ("iP" === navigator.platform.substr(0, 2)) {
                    var e = /constructor/i.test(window.HTMLElement)
                      , t = window.navigator
                      , n = t.userAgent
                      , r = !!window.indexedDB;
                    if (-1 !== n.indexOf("Safari") && -1 !== n.indexOf("Version") && !t.standalone)
                        return !r && e || !window.statusbar.visible ? this.IOS_DEVICE_WEBVIEW_TYPES.UIWEBVIEW_LIKE_SAFARI : window.webkit && window.webkit.messageHandlers || !e || r ? this.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW_LIKE_SAFARI : this.IOS_DEVICE_WEBVIEW_TYPES.SAFARI;
                    if (!r && e || !window.statusbar.visible)
                        return this.IOS_DEVICE_WEBVIEW_TYPES.UIWEBVIEW;
                    if (window.webkit && window.webkit.messageHandlers || !e || r)
                        return this.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW
                }
                return !1
            }
        };
        r.doHackOfIOSWkWebViewPositionFixedFailureByKeyboard = function() {
            var e = r.getIOSDeviceWebviewType();
            return e === r.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW || e === r.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW_LIKE_SAFARI
        }(),
        r.isWKWebView = a && (window.__wxjs_is_wkwebview || function() {
            var e = r.getIOSDeviceWebviewType();
            return e === r.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW || e === r.IOS_DEVICE_WEBVIEW_TYPES.WKWEBVIEW_LIKE_SAFARI
        }()),
        t.a = r
    },
    R8Tx: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("YEIV")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i);
        !function(e, t) {
            "function" == typeof define && n("PDX0") ? define(function() {
                return t(e)
            }) : t(e, !0)
        }(window, function(e, t) {
            function n(t, n, a) {
                e.WeixinJSBridge ? WeixinJSBridge.invoke(t, i(n), function(e) {
                    c(t, e, a)
                }) : u(t, a)
            }
            function a(t, n, a) {
                e.WeixinJSBridge ? WeixinJSBridge.on(t, function(e) {
                    a && a.trigger && a.trigger(e),
                    c(t, e, n)
                }) : u(t, a || n)
            }
            function i(e) {
                return (e = e || {}).appId = k.appId,
                e.verifyAppId = k.appId,
                e.verifySignType = "sha1",
                e.verifyTimestamp = k.timestamp + "",
                e.verifyNonceStr = k.nonceStr,
                e.verifySignature = k.signature,
                e
            }
            function s(e) {
                return {
                    timeStamp: e.timestamp + "",
                    nonceStr: e.nonceStr,
                    package: e.package,
                    paySign: e.paySign,
                    signType: e.signType || "SHA1"
                }
            }
            function c(e, t, n) {
                "openEnterpriseChat" == e && (t.errCode = t.err_code),
                delete t.err_code,
                delete t.err_desc,
                delete t.err_detail;
                var a = t.errMsg;
                a || (a = t.err_msg,
                delete t.err_msg,
                a = function(e, t) {
                    var n = e
                      , a = g[n];
                    a && (n = a);
                    var r = "ok";
                    if (t) {
                        var i = t.indexOf(":");
                        "confirm" == (r = t.substring(i + 1)) && (r = "ok"),
                        "failed" == r && (r = "fail"),
                        -1 != r.indexOf("failed_") && (r = r.substring(7)),
                        -1 != r.indexOf("fail_") && (r = r.substring(5)),
                        "access denied" != (r = (r = r.replace(/_/g, " ")).toLowerCase()) && "no permission to execute" != r || (r = "permission denied"),
                        "config" == n && "function not exist" == r && (r = "ok"),
                        "" == r && (r = "fail")
                    }
                    return t = n + ":" + r
                }(e, a),
                t.errMsg = a),
                (n = n || {})._complete && (n._complete(t),
                delete n._complete),
                a = t.errMsg || "",
                k.debug && !n.isInnerInvoke && alert(o()(t));
                var r = a.indexOf(":");
                switch (a.substring(r + 1)) {
                case "ok":
                    n.success && n.success(t);
                    break;
                case "cancel":
                    n.cancel && n.cancel(t);
                    break;
                default:
                    n.fail && n.fail(t)
                }
                n.complete && n.complete(t)
            }
            function l(e) {
                if (e) {
                    for (var t = 0, n = e.length; t < n; ++t) {
                        var a = e[t]
                          , r = m[a];
                        r && (e[t] = r)
                    }
                    return e
                }
            }
            function u(e, t) {
                if (!(!k.debug || t && t.isInnerInvoke)) {
                    var n = g[e];
                    n && (e = n),
                    t && t._complete && delete t._complete,
                    console.log('"' + e + '",', t || "")
                }
            }
            function p() {
                return (new Date).getTime()
            }
            function d(t) {
                C && (e.WeixinJSBridge ? t() : _.addEventListener && _.addEventListener("WeixinJSBridgeReady", t, !1) && _.addEventListener("QQJSBridgeReady", t, !1))
            }
            function h() {
                O.invoke || (O.invoke = function(t, n, a) {
                    e.WeixinJSBridge && WeixinJSBridge.invoke(t, i(n), a)
                }
                ,
                O.on = function(t, n) {
                    e.WeixinJSBridge && WeixinJSBridge.on(t, n)
                }
                )
            }
            if (!e.jWeixin) {
                var f, m = {
                    config: "preVerifyJSAPI",
                    onMenuShareTimeline: "menu:share:timeline",
                    onMenuShareAppMessage: "menu:share:appmessage",
                    onMenuShareQQ: "menu:share:qq",
                    onMenuShareWeibo: "menu:share:weiboApp",
                    onMenuShareQZone: "menu:share:QZone",
                    previewImage: "imagePreview",
                    getLocation: "geoLocation",
                    openProductSpecificView: "openProductViewWithPid",
                    addCard: "batchAddCard",
                    openCard: "batchViewCard",
                    chooseWXPay: "getBrandWCPayRequest",
                    openEnterpriseRedPacket: "getRecevieBizHongBaoRequest",
                    startSearchBeacons: "startMonitoringBeacons",
                    stopSearchBeacons: "stopMonitoringBeacons",
                    onSearchBeacons: "onBeaconsInRange",
                    consumeAndShareCard: "consumedShareCard",
                    openAddress: "editAddress"
                }, g = function() {
                    var e = {};
                    for (var t in m)
                        e[m[t]] = t;
                    return e
                }(), _ = e.document, v = _.title, S = navigator.userAgent.toLowerCase(), y = navigator.platform.toLowerCase(), A = !(!y.match("mac") && !y.match("win")), E = -1 != S.indexOf("wxdebugger"), C = !0, b = -1 != S.indexOf("android"), I = -1 != S.indexOf("iphone") || -1 != S.indexOf("ipad"), T = function() {
                    var e = S.match(/micromessenger\/(\d+\.\d+\.\d+)/) || S.match(/micromessenger\/(\d+\.\d+)/);
                    return e ? e[1] : ""
                }(), w = {
                    initStartTime: p(),
                    initEndTime: 0,
                    preVerifyStartTime: 0,
                    preVerifyEndTime: 0
                }, N = {
                    version: 1,
                    appId: "",
                    initTime: 0,
                    preVerifyTime: 0,
                    networkType: "",
                    isPreVerifyOk: 1,
                    systemType: I ? 1 : b ? 2 : -1,
                    clientVersion: T,
                    url: encodeURIComponent(location.href)
                }, k = {}, R = {
                    _completes: []
                }, P = {
                    state: 0,
                    data: {}
                };
                d(function() {
                    w.initEndTime = p()
                });
                var D = !1
                  , L = []
                  , O = (f = {
                    config: function(e) {
                        k = e,
                        u("config", e);
                        var t = !1 !== k.check;
                        d(function() {
                            if (t)
                                n(m.config, {
                                    verifyJsApiList: l(k.jsApiList)
                                }, function() {
                                    R._complete = function(e) {
                                        w.preVerifyEndTime = p(),
                                        P.state = 1,
                                        P.data = e
                                    }
                                    ,
                                    R.success = function(e) {
                                        N.isPreVerifyOk = 0
                                    }
                                    ,
                                    R.fail = function(e) {
                                        R._fail ? R._fail(e) : P.state = -1
                                    }
                                    ;
                                    var e = R._completes;
                                    return e.push(function() {
                                        !function(e) {
                                            if (!(A || E || k.debug || T < "6.0.2" || N.systemType < 0)) {
                                                var t = new Image;
                                                N.appId = k.appId,
                                                N.initTime = w.initEndTime - w.initStartTime,
                                                N.preVerifyTime = w.preVerifyEndTime - w.preVerifyStartTime,
                                                O.getNetworkType({
                                                    isInnerInvoke: !0,
                                                    success: function(e) {
                                                        N.networkType = e.networkType;
                                                        var n = "https://open.weixin.qq.com/sdk/report?v=" + N.version + "&o=" + N.isPreVerifyOk + "&s=" + N.systemType + "&c=" + N.clientVersion + "&a=" + N.appId + "&n=" + N.networkType + "&i=" + N.initTime + "&p=" + N.preVerifyTime + "&u=" + N.url;
                                                        t.src = n
                                                    }
                                                })
                                            }
                                        }()
                                    }),
                                    R.complete = function(t) {
                                        for (var n = 0, a = e.length; n < a; ++n)
                                            e[n]();
                                        R._completes = []
                                    }
                                    ,
                                    R
                                }()),
                                w.preVerifyStartTime = p();
                            else {
                                P.state = 1;
                                for (var e = R._completes, a = 0, r = e.length; a < r; ++a)
                                    e[a]();
                                R._completes = []
                            }
                        }),
                        h()
                    },
                    ready: function(e) {
                        0 != P.state ? e() : (R._completes.push(e),
                        !C && k.debug && e())
                    },
                    error: function(e) {
                        T < "6.0.2" || (-1 == P.state ? e(P.data) : R._fail = e)
                    },
                    checkJsApi: function(e) {
                        n("checkJsApi", {
                            jsApiList: l(e.jsApiList)
                        }, (e._complete = function(e) {
                            if (b) {
                                var t = e.checkResult;
                                t && (e.checkResult = JSON.parse(t))
                            }
                            e = function(e) {
                                var t = e.checkResult;
                                for (var n in t) {
                                    var a = g[n];
                                    a && (t[a] = t[n],
                                    delete t[n])
                                }
                                return e
                            }(e)
                        }
                        ,
                        e))
                    },
                    onMenuShareTimeline: function(e) {
                        a(m.onMenuShareTimeline, {
                            complete: function() {
                                n("shareTimeline", {
                                    title: e.title || v,
                                    desc: e.title || v,
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href,
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareAppMessage: function(e) {
                        a(m.onMenuShareAppMessage, {
                            complete: function(t) {
                                "favorite" === t.scene ? n("sendAppMessage", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    link: e.link || location.href,
                                    img_url: e.imgUrl || "",
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }) : n("sendAppMessage", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    link: e.link || location.href,
                                    img_url: e.imgUrl || "",
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareQQ: function(e) {
                        a(m.onMenuShareQQ, {
                            complete: function() {
                                n("shareQQ", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareWeibo: function(e) {
                        a(m.onMenuShareWeibo, {
                            complete: function() {
                                n("shareWeiboApp", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareQZone: function(e) {
                        a(m.onMenuShareQZone, {
                            complete: function() {
                                n("shareQZone", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    updateTimelineShareData: function(e) {
                        n("updateTimelineShareData", {
                            title: e.title,
                            link: e.link,
                            imgUrl: e.imgUrl
                        }, e)
                    },
                    updateAppMessageShareData: function(e) {
                        n("updateAppMessageShareData", {
                            title: e.title,
                            desc: e.desc,
                            link: e.link,
                            imgUrl: e.imgUrl
                        }, e)
                    },
                    startRecord: function(e) {
                        n("startRecord", {}, e)
                    },
                    stopRecord: function(e) {
                        n("stopRecord", {}, e)
                    },
                    onVoiceRecordEnd: function(e) {
                        a("onVoiceRecordEnd", e)
                    },
                    playVoice: function(e) {
                        n("playVoice", {
                            localId: e.localId
                        }, e)
                    },
                    pauseVoice: function(e) {
                        n("pauseVoice", {
                            localId: e.localId
                        }, e)
                    },
                    stopVoice: function(e) {
                        n("stopVoice", {
                            localId: e.localId
                        }, e)
                    },
                    onVoicePlayEnd: function(e) {
                        a("onVoicePlayEnd", e)
                    },
                    uploadVoice: function(e) {
                        n("uploadVoice", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    downloadVoice: function(e) {
                        n("downloadVoice", {
                            serverId: e.serverId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    translateVoice: function(e) {
                        n("translateVoice", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    chooseImage: function(e) {
                        n("chooseImage", {
                            scene: "1|2",
                            count: e.count || 9,
                            sizeType: e.sizeType || ["original", "compressed"],
                            sourceType: e.sourceType || ["album", "camera"]
                        }, (e._complete = function(e) {
                            if (b) {
                                var t = e.localIds;
                                try {
                                    t && (e.localIds = JSON.parse(t))
                                } catch (e) {}
                            }
                        }
                        ,
                        e))
                    },
                    getLocation: function(e) {},
                    previewImage: function(e) {
                        n(m.previewImage, {
                            current: e.current,
                            urls: e.urls
                        }, e)
                    },
                    uploadImage: function(e) {
                        n("uploadImage", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    downloadImage: function(e) {
                        n("downloadImage", {
                            serverId: e.serverId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    getLocalImgData: function(e) {
                        !1 === D ? (D = !0,
                        n("getLocalImgData", {
                            localId: e.localId
                        }, (e._complete = function(e) {
                            if (D = !1,
                            L.length > 0) {
                                var t = L.shift();
                                wx.getLocalImgData(t)
                            }
                        }
                        ,
                        e))) : L.push(e)
                    },
                    getNetworkType: function(e) {
                        n("getNetworkType", {}, (e._complete = function(e) {
                            e = function(e) {
                                var t = e.errMsg;
                                e.errMsg = "getNetworkType:ok";
                                e.subtype;
                                if (e.networkType)
                                    return e;
                                var n = t.indexOf(":")
                                  , a = t.substring(n + 1);
                                switch (a) {
                                case "wifi":
                                case "edge":
                                case "wwan":
                                    e.networkType = a;
                                    break;
                                default:
                                    e.errMsg = "getNetworkType:fail"
                                }
                                return e
                            }(e)
                        }
                        ,
                        e))
                    },
                    openLocation: function(e) {
                        n("openLocation", {
                            latitude: e.latitude,
                            longitude: e.longitude,
                            name: e.name || "",
                            address: e.address || "",
                            scale: e.scale || 28,
                            infoUrl: e.infoUrl || ""
                        }, e)
                    }
                },
                r()(f, "getLocation", function(e) {
                    e = e || {},
                    n(m.getLocation, {
                        type: e.type || "wgs84"
                    }, (e._complete = function(e) {
                        delete e.type
                    }
                    ,
                    e))
                }),
                r()(f, "hideOptionMenu", function(e) {
                    n("hideOptionMenu", {}, e)
                }),
                r()(f, "showOptionMenu", function(e) {
                    n("showOptionMenu", {}, e)
                }),
                r()(f, "closeWindow", function(e) {
                    n("closeWindow", {}, e = e || {})
                }),
                r()(f, "hideMenuItems", function(e) {
                    n("hideMenuItems", {
                        menuList: e.menuList
                    }, e)
                }),
                r()(f, "showMenuItems", function(e) {
                    n("showMenuItems", {
                        menuList: e.menuList
                    }, e)
                }),
                r()(f, "hideAllNonBaseMenuItem", function(e) {
                    n("hideAllNonBaseMenuItem", {}, e)
                }),
                r()(f, "showAllNonBaseMenuItem", function(e) {
                    n("showAllNonBaseMenuItem", {}, e)
                }),
                r()(f, "scanQRCode", function(e) {
                    n("scanQRCode", {
                        needResult: (e = e || {}).needResult || 0,
                        scanType: e.scanType || ["qrCode", "barCode"]
                    }, (e._complete = function(e) {
                        if (I) {
                            var t = e.resultStr;
                            if (t) {
                                var n = JSON.parse(t);
                                e.resultStr = n && n.scan_code && n.scan_code.scan_result
                            }
                        }
                    }
                    ,
                    e))
                }),
                r()(f, "openAddress", function(e) {
                    n(m.openAddress, {}, (e._complete = function(e) {
                        e = function(e) {
                            return e.postalCode = e.addressPostalCode,
                            delete e.addressPostalCode,
                            e.provinceName = e.proviceFirstStageName,
                            delete e.proviceFirstStageName,
                            e.cityName = e.addressCitySecondStageName,
                            delete e.addressCitySecondStageName,
                            e.countryName = e.addressCountiesThirdStageName,
                            delete e.addressCountiesThirdStageName,
                            e.detailInfo = e.addressDetailInfo,
                            delete e.addressDetailInfo,
                            e
                        }(e)
                    }
                    ,
                    e))
                }),
                r()(f, "openProductSpecificView", function(e) {
                    n(m.openProductSpecificView, {
                        pid: e.productId,
                        view_type: e.viewType || 0,
                        ext_info: e.extInfo
                    }, e)
                }),
                r()(f, "addCard", function(e) {
                    for (var t = e.cardList, a = [], r = 0, i = t.length; r < i; ++r) {
                        var o = t[r]
                          , s = {
                            card_id: o.cardId,
                            card_ext: o.cardExt
                        };
                        a.push(s)
                    }
                    n(m.addCard, {
                        card_list: a
                    }, (e._complete = function(e) {
                        var t = e.card_list;
                        if (t) {
                            for (var n = 0, a = (t = JSON.parse(t)).length; n < a; ++n) {
                                var r = t[n];
                                r.cardId = r.card_id,
                                r.cardExt = r.card_ext,
                                r.isSuccess = !!r.is_succ,
                                delete r.card_id,
                                delete r.card_ext,
                                delete r.is_succ
                            }
                            e.cardList = t,
                            delete e.card_list
                        }
                    }
                    ,
                    e))
                }),
                r()(f, "chooseCard", function(e) {
                    n("chooseCard", {
                        app_id: k.appId,
                        location_id: e.shopId || "",
                        sign_type: e.signType || "SHA1",
                        card_id: e.cardId || "",
                        card_type: e.cardType || "",
                        card_sign: e.cardSign,
                        time_stamp: e.timestamp + "",
                        nonce_str: e.nonceStr
                    }, (e._complete = function(e) {
                        e.cardList = e.choose_card_info,
                        delete e.choose_card_info
                    }
                    ,
                    e))
                }),
                r()(f, "openCard", function(e) {
                    for (var t = e.cardList, a = [], r = 0, i = t.length; r < i; ++r) {
                        var o = t[r]
                          , s = {
                            card_id: o.cardId,
                            code: o.code
                        };
                        a.push(s)
                    }
                    n(m.openCard, {
                        card_list: a
                    }, e)
                }),
                r()(f, "consumeAndShareCard", function(e) {
                    n(m.consumeAndShareCard, {
                        consumedCardId: e.cardId,
                        consumedCode: e.code
                    }, e)
                }),
                r()(f, "chooseWXPay", function(e) {
                    n(m.chooseWXPay, s(e), e)
                }),
                r()(f, "openEnterpriseRedPacket", function(e) {
                    n(m.openEnterpriseRedPacket, s(e), e)
                }),
                r()(f, "startSearchBeacons", function(e) {
                    n(m.startSearchBeacons, {
                        ticket: e.ticket
                    }, e)
                }),
                r()(f, "stopSearchBeacons", function(e) {
                    n(m.stopSearchBeacons, {}, e)
                }),
                r()(f, "onSearchBeacons", function(e) {
                    a(m.onSearchBeacons, e)
                }),
                r()(f, "openEnterpriseChat", function(e) {
                    n("openEnterpriseChat", {
                        useridlist: e.userIds,
                        chatname: e.groupName
                    }, e)
                }),
                r()(f, "launchMiniProgram", function(e) {
                    n("launchMiniProgram", {
                        targetAppId: e.targetAppId,
                        path: function(e) {
                            if ("string" == typeof e && e.length > 0) {
                                var t = e.split("?")[0]
                                  , n = e.split("?")[1];
                                return t += ".html",
                                void 0 !== n ? t + "?" + n : t
                            }
                        }(e.path),
                        envVersion: e.envVersion
                    }, e)
                }),
                r()(f, "miniProgram", {
                    navigateBack: function(e) {
                        e = e || {},
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "navigateBack",
                                arg: {
                                    delta: e.delta || 1
                                }
                            }, e)
                        })
                    },
                    navigateTo: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "navigateTo",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    redirectTo: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "redirectTo",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    switchTab: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "switchTab",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    reLaunch: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "reLaunch",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    postMessage: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "postMessage",
                                arg: e.data || {}
                            }, e)
                        })
                    },
                    getEnv: function(t) {
                        d(function() {
                            t({
                                miniprogram: "miniprogram" === e.__wxjs_environment
                            })
                        })
                    }
                }),
                f)
                  , M = 1
                  , U = {};
                return _.addEventListener("error", function(e) {
                    if (!b) {
                        var t = e.target
                          , n = t.tagName
                          , a = t.src;
                        if (("IMG" == n || "VIDEO" == n || "AUDIO" == n || "SOURCE" == n) && -1 != a.indexOf("wxlocalresource://")) {
                            e.preventDefault(),
                            e.stopPropagation();
                            var r = t["wx-id"];
                            if (r || (r = M++,
                            t["wx-id"] = r),
                            U[r])
                                return;
                            U[r] = !0,
                            wx.ready(function() {
                                wx.getLocalImgData({
                                    localId: a,
                                    success: function(e) {
                                        t.src = e.localData
                                    }
                                })
                            })
                        }
                    }
                }, !0),
                _.addEventListener("load", function(e) {
                    if (!b) {
                        var t = e.target
                          , n = t.tagName;
                        if (t.src,
                        "IMG" == n || "VIDEO" == n || "AUDIO" == n || "SOURCE" == n) {
                            var a = t["wx-id"];
                            a && (U[a] = !1)
                        }
                    }
                }, !0),
                O && (e.qq = e.wx = e.jWeixin = O),
                O
            }
        })
    },
    Rr5R: function(e, t, n) {},
    RuNl: function(e, t, n) {
        var a = n("Claq")
          , r = n("Q8e5")
          , i = "string" == typeof a ? [[e.i, a, ""]] : a;
        (t = e.exports = a.locals || {})._getContent = function() {
            return i
        }
        ,
        t._getCss = function() {
            return "" + a
        }
        ,
        t._insertCss = function(e) {
            return r(i, e)
        }
    },
    SmUH: function(e, t) {
        e.exports = '<div>\n<style>\n.pin-spinner-2 {\n    display: none;\n    position: fixed;\n    width: .66rem;\n    height: .66rem;\n    top: 35%;\n    margin: 0 auto;\n    left: 0;\n    right: 0;\n    z-index: 999999999;\n}\n\n.ps-inner-box {\n    width: 100%;\n    height: 100%;\n}\n\n.ps-rotate-img {\n    width: .25rem;\n    height: .25rem;\n    margin: auto;\n    left: 0;\n    right: 0;\n    top: 0;\n    bottom: 0;\n    animation: rotateImg 2.5s linear infinite;\n    -webkit-animation: rotateImg 2.5s linear infinite;\n    z-index: 9999999999;\n    position: absolute;\n}\n\n.ps-rotate-msg {\n    width: 100%;\n    font-size: .15rem;\n    text-align: center;\n    color: #fff;\n    position: relative;\n    bottom: 0px;\n    display: none;\n}\n\n.ps-background {\n    display: none;\n    position: absolute;\n    width: 100%;\n    height: 100%;\n    opacity: 0.7;\n    background-color: #000;\n    border-radius: .09rem;\n}\n\n.pin-spinner-2 {\n    display: block;\n    top: 50%;\n    margin-top: -.66rem;\n    width: .66rem;\n    height: .66rem;\n}\n\n.pin-spinner-2.hasMessageText {\n    margin-top: -.82rem;\n    width: 1rem;\n    height: 1rem;\n}\n\n.hasMessageText .ps-rotate-img {\n    bottom: .43rem;\n    top: .18rem;\n    width: .36rem;\n    height: .36rem;\n}\n\n.hasMessageText .ps-rotate-msg {\n    display: block;\n    bottom: .32rem;\n}\n\n\n@keyframes rotateImg {\n    0% {\n        transform: rotateZ(0deg);\n    }\n    50% {\n        transform: rotateZ(180deg);\n    }\n    100% {\n        transform: rotateZ(360deg);\n    }\n}\n\n@-webkit-keyframes rotateImg {\n    0% {\n        -webkit-transform: rotateZ(0deg);\n    }\n    50% {\n        -webkit-transform: rotateZ(180deg);\n    }\n    100% {\n        -webkit-transform: rotateZ(360deg);\n    }\n}\n\n@media only screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) {\n    .pin-spinner-2 {\n        margin-top: -.82rem;\n    }\n}\n</style>\n<div id="pin-spinner" class="pin-spinner-2">\n    <div id="ps-background" class="ps-background"></div>\n    <div class="ps-inner-box">\n        <img id="imgInit" class="ps-rotate-img">\n    </div>\n    <div id="msgInit" class="ps-rotate-msg"></div>\n\n</div>\n</div>\n'
    },
    "T/fs": function(e, t, n) {},
    UUTy: function(e, t, n) {},
    UbGT: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("+zrp")
          , g = n("u16y")
          , _ = n("b5fu")
          , v = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "clickConfirm",
                value: function(e) {
                    e && (e.stopPropagation(),
                    e.preventDefault()),
                    _.a.call(this.props.confirmCallback, this.state.checkboxSelected)
                }
            }, {
                key: "render",
                value: function() {
                    var e = this
                      , t = this.props
                      , n = [];
                    return t.desc && t.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("li", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        className: "bg-fill",
                        style: {
                            display: this.state.display
                        }
                    }, f.a.createElement("div", {
                        className: "alert-coupon-send"
                    }, f.a.createElement("div", {
                        className: "alert-close",
                        onClick: function(t) {
                            return e.clickHide()
                        }
                    }), f.a.createElement("ul", {
                        className: "alert-coupon-send-desc"
                    }, n), f.a.createElement("p", {
                        className: "alert-coupon-send-confirm",
                        onClick: function(t) {
                            return e.clickConfirm()
                        }
                    })))
                }
            }]),
            t
        }(m.a);
        v.defaultProps = {
            img: g.a.getCDNImgURL("coupons/coupon_send_bg_v2.png"),
            desc: ["快邀请4位好友一起拆红包", "最高可领20元红包哦！~"],
            confirm: "发红包"
        },
        t.default = v
    },
    UxpZ: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n("gDS+")
              , r = n.n(a)
              , i = n("xJ31")
              , o = n("AGSb")
              , s = n("0P1e")
              , c = n("Fcpp")
              , l = function() {
                var e = location.protocol + "//cmta.yangkeduo.com/api/ajax";
                return "m.hutaojie.com" === location.hostname ? "" : e
            }();
            t.a = {
                tracking: function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                      , n = {
                        1: 1,
                        2: .5,
                        4: .25,
                        5: .2,
                        10: .1
                    }
                      , a = 1
                      , u = 1;
                    if (window.__CMT_AMPLIFY_RATE__) {
                        var p = window.__CMT_AMPLIFY_RATE__;
                        if (n[p])
                            a = +p,
                            u = n[p];
                        else {
                            var d = {
                                op: "real_error",
                                page_url: location.href,
                                error_message: "cmt放大倍数" + p + "不合法支持1,2,4,5,10"
                            };
                            c.a.trackingRecord(d)
                        }
                    }
                    if (!(Math.random() > u)) {
                        var h = t.requestTime
                          , f = t.resTimeConsume
                          , m = t.reqData
                          , g = t.resData
                          , _ = t.apiUrl
                          , v = t.statusCode
                          , S = t.pageId
                          , y = 0
                          , A = 0;
                        m && (y = r()(m).length),
                        g && (A = r()(g).length);
                        var E = Math.pow(10, 5) + Math.floor(Math.random() * (Math.pow(10, 6) - Math.pow(10, 5)));
                        Object(s.a)().then(function(t) {
                            var n = {
                                v: 1,
                                t: h,
                                r: E,
                                c: Object(i.a)(h + "-" + E),
                                d: {
                                    t: Date.now(),
                                    tu: _,
                                    n: t,
                                    c: v,
                                    r: a,
                                    rt: f,
                                    q: y,
                                    p: A,
                                    e: {
                                        uid: Object(o.a)("pdd_user_id"),
                                        page_id: S,
                                        model: navigator.userAgent
                                    }
                                }
                            }
                              , s = {
                                method: "POST",
                                body: r()(n),
                                headers: {
                                    "Content-Type": "application/json;charset=UTF-8"
                                },
                                credentials: "include"
                            };
                            return e(l, s)
                        })
                    }
                }
            }
        }
        ).call(this, n("BlQd"))
    },
    VdQI: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("q1tI")
          , r = n.n(a)
          , i = n("i8i4")
          , o = n.n(i)
          , s = n("b5fu")
          , c = n("YEIV")
          , l = {
            Default: "alert_default_v3",
            AlertNewUserGroup: "alert_new_user_group",
            AlertAppDownload: "alert_app_download",
            AlertOpenAppNotification: "alert_open_app_notification",
            AlertCouponSend: "alert_coupon_send",
            AlertCouponSendV2: "alert_coupon_send_v2",
            AlertFreeTrial: "alert_free_trial",
            IDCardHint: "ID_card_hint",
            FCLink: "fc_link",
            FlashGroupsRules: "flash_groups_rules",
            AlertFriendPayExplain: "alert_friend_pay_explain",
            AssistFreeCouponRules: "assist_free_coupon_rules"
        }
          , u = n.n(c)()({
            Default: "confirm_default_v3",
            ConfirmShipment: "confirm_shipment",
            ConfirmAppGroup: "confirm_app_group",
            ConfirmWeChatWapPay: "confirm_wechat_wap_pay",
            ConfirmWeChatH5Pay: "confirm_wechat_h5_pay",
            ConfirmAppUpdate: "confirm_app_udpate",
            ConfirmAppUpdateV2: "confirm_app_udpate_v2",
            ConfirmAppDownload: "confirm_app_download",
            ConfirmAppDownloadV2: "confirm_app_download_v2",
            ConfirmJSPhotoAppUpdate: "confirm_jsphoto_app_update",
            ConfirmAfterGroupShare: "confirm_after_group_share",
            ConfirmDefaultV2: "confirm_default_v2",
            UnpayedAlarm: "unpayed_alarm",
            AttendanceDownload: "attendance_download",
            AttendanceSignResult: "attendance_sign_result"
        }, "ConfirmShipment", "confirm_shipment")
          , p = {};
        p[l.FCLink] = n("pfHJ"),
        p[l.AlertAppDownload] = n("c5EO"),
        p[l.AlertCouponSend] = n("UbGT"),
        p[l.AlertCouponSendV2] = n("Bb3D"),
        p[u.ConfirmAppDownload] = n("X3gk"),
        p[u.ConfirmAppDownloadV2] = n("3yit"),
        p[u.ConfirmAppUpdate] = n("mKPX"),
        p[u.DefaultV2] = n("BTIB"),
        p[u.ConfirmShipment] = n("BNiH"),
        p[u.Default] = n("JH3l");
        var d = null;
        t.default = function() {
            var e = {}
              , t = function(t, n) {
                var a = p[t.type];
                !e[n] && a || d.show();
                var i = document.createElement("DIV");
                document.body.appendChild(i),
                d = o.a.render(r.a.createElement(a.default, {
                    opts: t.opts || t.options,
                    confirmCallback: t.confirmCallback,
                    cancelCallback: t.cancelCallback,
                    hideCallback: t.hideCallback
                }), i),
                e[n] = !0
            };
            return {
                load: function(e) {
                    if (p[(e = e || {}).type]) {
                        var n = "jsalert-" + e.type;
                        e.isUnique || (n += Date.now());
                        var a = function() {
                            t(e, n),
                            e.options && s.a.call(e.options.showCallback)
                        };
                        e.options.delayLoad ? e.options.delayLoad(a, n) : a()
                    }
                },
                show: t,
                hide: function() {}
            }
        }()
    },
    Vkgz: function(e, t, n) {
        "use strict";
        var a = n("GQeE")
          , r = n.n(a)
          , i = 100
          , o = 1;
        function s(e, t) {
            for (var n = (t = t || 2) - (e = (e || "").toString()).length, a = 0; a < n; a++)
                e = "0" + e;
            return e
        }
        var c = {
            price: function(e, t) {
                e = parseFloat(e, 10) || 0,
                (t = t || o) === i && (e /= 100);
                var n = (e = e.toString()).indexOf(".");
                if (n >= 0) {
                    for (var a = (e = e.slice(0, n + 3)).length - 1; "0" === e.charAt(a) && a > 0; )
                        a--;
                    "." === (e = e.slice(0, a + 1)).charAt(e.length - 1) && (e = e.slice(0, e.length - 1))
                }
                return e
            },
            sales: function(e) {
                if ((e = parseInt(e, 10) || 0) < 9999)
                    return e.toString();
                if (e <= 99999) {
                    var t = parseInt(e / 1e3, 10);
                    return parseInt(t / 10, 10) + "." + t % 10 + "万"
                }
                return parseInt(e / 1e4, 10).toString() + "万"
            },
            discount: function(e) {
                return "0.0" === (e = (e = parseFloat(e, 10) || 0).toFixed(1)) && (e = "0.1"),
                e
            },
            timeParams: function(e) {
                e = parseInt(e, 10) || 0;
                var t = new Date(1e3 * e);
                return {
                    year: t.getFullYear().toString(),
                    month: (t.getMonth() + 1).toString(),
                    date: t.getDate().toString(),
                    hours: t.getHours().toString(),
                    minutes: t.getMinutes().toString(),
                    seconds: t.getSeconds().toString(),
                    day: t.getDay().toString()
                }
            },
            formatTime: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "YYYY-MM-dd hh:mm:ss";
                e = parseInt(e, 10);
                var n = parseInt(Date.now() / 1e3, 10);
                e || (e = n),
                e.toString().length - n.toString().length == 3 && (e = parseInt(e / 1e3, 10));
                var a = this.timeParams(e)
                  , r = {
                    "Y+": a.year,
                    "M+": a.month,
                    "d+": a.date,
                    "h+": a.hours,
                    "m+": a.minutes,
                    "s+": a.seconds
                };
                for (var i in r)
                    if (new RegExp("(" + i + ")").test(t)) {
                        var o = "" + r[i];
                        RegExp.$1 && ("Y+" === i ? o = o.substr(o.length - RegExp.$1.length) : RegExp.$1.length > 1 && 1 === o.length && (o = "0" + o),
                        t = t.replace(RegExp.$1, o))
                    }
                return t
            },
            time: function(e, t) {
                e || (e = parseInt(Date.now() / 1e3, 10)),
                t = t || "YYYY-M-d h:m";
                var n = this.timeParams(e);
                return "YYYY-MM-dd" === t ? [n.year, s(n.month), s(n.date)].join("-") : "YYYY.M.d" === t ? [n.year, n.month, n.date].join(".") : "YYYY.MM.dd" === t ? [n.year, s(n.month), s(n.date)].join(".") : "hh:mm" === t ? [s(n.hours), s(n.minutes)].join(":") : "hh" === t ? s(n.hours) : "MM-dd hh:mm" === t ? [[s(n.month), s(n.date)].join("-"), [s(n.hours), s(n.minutes)].join(":")].join(" ") : "M.d hh:mm" === t ? [[n.month, n.date].join("."), [s(n.hours), s(n.minutes)].join(":")].join(" ") : "M月d日" === t ? n.month + "月" + n.date + "日" : "M月d日 hh:mm" === t ? [s(n.month) + "月" + s(n.date) + "日", [s(n.hours), s(n.minutes)].join(":")].join(" ") : "Y年M月d日 hh:mm" === t ? [n.year + "年" + s(n.month) + "月" + s(n.date) + "日", [s(n.hours), s(n.minutes)].join(":")].join(" ") : "YYYY-MM-dd hh:mm" === t ? [[n.year, s(n.month), s(n.date)].join("-"), [s(n.hours), s(n.minutes)].join(":")].join(" ") : "YYYY-MM-dd hh:mm:ss" === t ? [[n.year, s(n.month), s(n.date)].join("-"), [s(n.hours), s(n.minutes), s(n.seconds)].join(":")].join(" ") : "YYYY-M-d" === t ? [n.year, s(n.month), s(n.date)].join("-") : "hh:mm:ss" === t ? [s(n.hours), s(n.minutes), s(n.seconds)].join(":") : "YYYY/M/d" === t ? [n.year, s(n.month), s(n.date)].join("/") : "MM.dd" === t ? [s(n.month), s(n.date)].join(".") : "Y年M月d日" === t ? [n.year + "年" + n.month + "月" + n.date + "日"].join("") : "MM月dd日" === t ? s(n.month) + "月" + s(n.date) + "日" : "YYYY年MM月dd日" === t ? n.year + "年" + s(n.month) + "月" + s(n.date) + "日" : "MM月dd日hh:mm:ss" === t ? s(n.month) + "月" + s(n.date) + "日" + [s(n.hours), s(n.minutes), s(n.seconds)].join(":") : [[n.year, n.month, n.date].join("-"), [n.hours, s(n.minutes)].join(":")].join(" ")
            },
            timeSpan: function(e, t) {
                var n = Math.max(parseInt(t, 10) - parseInt(e, 10), 0);
                return n >= 86400 ? Math.floor(n / 86400) + "天" : n >= 3600 ? Math.floor(n / 3600) + "小时" : n >= 60 ? Math.floor(n / 60) + "分钟" : n + "秒"
            },
            goodsNameWithPrice: function(e, t, n) {
                return n ? e : t + "元 " + e
            },
            toCamel: function(e, t, n) {
                e = e || {},
                t = t || r()(e);
                var a = "function" == typeof n;
                return (t || []).forEach(function(t) {
                    if (e.hasOwnProperty(t)) {
                        var r = e[t]
                          , i = t.replace(/\_./g, function(e) {
                            return e.replace(/\_/g, "").toUpperCase()
                        });
                        i !== t && (e[i] = a ? n(r) : r,
                        delete e[t])
                    }
                }),
                e
            },
            roundToFixed: function(e, t) {
                return this.round(e, t).toFixed(t)
            },
            stringWithEmoji: function(e, t, n) {
                if ((t = parseInt(t || 0, 10) || 0) <= 0)
                    return e;
                if ("string" != typeof e || e.length <= 0)
                    return "";
                var a = /[\uD800-\uDBFF][\uDC00-\uDFFF]/;
                return function e(t) {
                    if (t.length <= 0)
                        return [];
                    var n = t.match(a);
                    if (!n)
                        return t.split("");
                    var r = t.slice(0, n.index)
                      , i = n[0]
                      , o = t.slice(n.index).replace(a, "");
                    return r.split("").concat([i], e(o))
                }(e).slice(0, t).join("")
            },
            round: function(e, t) {
                return void 0 === t || 0 == +t ? Math.round(e) : (e = +e,
                t = +t,
                isNaN(e) || "number" != typeof t || t % 1 != 0 ? NaN : (e = e.toString().split("e"),
                +((e = (e = Math.round(+(e[0] + "e" + (e[1] ? +e[1] + t : t)))).toString().split("e"))[0] + "e" + (e[1] ? +e[1] - t : -t))))
            },
            leftPadZero: s
        };
        t.a = c
    },
    X3gk: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e, t = this;
                    this.props.title && (e = f.a.createElement("p", {
                        className: "title"
                    }, this.props.title));
                    var n = [];
                    return this.props.desc && this.props.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("p", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill"
                    }, f.a.createElement("div", {
                        id: "confirm-app-download"
                    }, f.a.createElement("div", {
                        className: "detail"
                    }, e, n, f.a.createElement("div", {
                        className: "buttons"
                    }, f.a.createElement("div", {
                        className: "cancel-button",
                        onClick: function(e) {
                            t.clickCancel(e)
                        }
                    }, this.props.cancel), f.a.createElement("div", {
                        className: "confirm-button",
                        onClick: function(e) {
                            t.clickConfirm(e)
                        }
                    }, this.props.confirm)))))
                }
            }]),
            t
        }(n("+zrp").a);
        m.defaultProps = {
            desc: ["只能在App中使用哦"],
            confirm: "去使用",
            cancel: "取消"
        },
        t.default = m
    },
    XUo1: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("YEIV")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i);
        !function(e, t) {
            "function" == typeof define && n("PDX0") ? define(function() {
                return t(e)
            }) : t(e, !0)
        }(window, function(e, t) {
            function n(t, n, a) {
                e.WeixinJSBridge ? WeixinJSBridge.invoke(t, i(n), function(e) {
                    c(t, e, a)
                }) : u(t, a)
            }
            function a(t, n, a) {
                e.WeixinJSBridge ? WeixinJSBridge.on(t, function(e) {
                    a && a.trigger && a.trigger(e),
                    c(t, e, n)
                }) : u(t, a || n)
            }
            function i(e) {
                return (e = e || {}).appId = k.appId,
                e.verifyAppId = k.appId,
                e.verifySignType = "sha1",
                e.verifyTimestamp = k.timestamp + "",
                e.verifyNonceStr = k.nonceStr,
                e.verifySignature = k.signature,
                e
            }
            function s(e) {
                return {
                    timeStamp: e.timestamp + "",
                    nonceStr: e.nonceStr,
                    package: e.package,
                    paySign: e.paySign,
                    signType: e.signType || "SHA1"
                }
            }
            function c(e, t, n) {
                "openEnterpriseChat" == e && (t.errCode = t.err_code),
                delete t.err_code,
                delete t.err_desc,
                delete t.err_detail;
                var a = t.errMsg;
                a || (a = t.err_msg,
                delete t.err_msg,
                a = function(e, t) {
                    var n = e
                      , a = g[n];
                    a && (n = a);
                    var r = "ok";
                    if (t) {
                        var i = t.indexOf(":");
                        "confirm" == (r = t.substring(i + 1)) && (r = "ok"),
                        "failed" == r && (r = "fail"),
                        -1 != r.indexOf("failed_") && (r = r.substring(7)),
                        -1 != r.indexOf("fail_") && (r = r.substring(5)),
                        "access denied" != (r = (r = r.replace(/_/g, " ")).toLowerCase()) && "no permission to execute" != r || (r = "permission denied"),
                        "config" == n && "function not exist" == r && (r = "ok"),
                        "" == r && (r = "fail")
                    }
                    return t = n + ":" + r
                }(e, a),
                t.errMsg = a),
                (n = n || {})._complete && (n._complete(t),
                delete n._complete),
                a = t.errMsg || "",
                k.debug && !n.isInnerInvoke && alert(o()(t));
                var r = a.indexOf(":");
                switch (a.substring(r + 1)) {
                case "ok":
                    n.success && n.success(t);
                    break;
                case "cancel":
                    n.cancel && n.cancel(t);
                    break;
                default:
                    n.fail && n.fail(t)
                }
                n.complete && n.complete(t)
            }
            function l(e) {
                if (e) {
                    for (var t = 0, n = e.length; t < n; ++t) {
                        var a = e[t]
                          , r = m[a];
                        r && (e[t] = r)
                    }
                    return e
                }
            }
            function u(e, t) {
                if (!(!k.debug || t && t.isInnerInvoke)) {
                    var n = g[e];
                    n && (e = n),
                    t && t._complete && delete t._complete,
                    console.log('"' + e + '",', t || "")
                }
            }
            function p() {
                return (new Date).getTime()
            }
            function d(t) {
                C && (e.WeixinJSBridge ? t() : _.addEventListener && _.addEventListener("WeixinJSBridgeReady", t, !1))
            }
            function h() {
                O.invoke || (O.invoke = function(t, n, a) {
                    e.WeixinJSBridge && WeixinJSBridge.invoke(t, i(n), a)
                }
                ,
                O.on = function(t, n) {
                    e.WeixinJSBridge && WeixinJSBridge.on(t, n)
                }
                )
            }
            if (!e.jWeixin) {
                var f, m = {
                    config: "preVerifyJSAPI",
                    onMenuShareTimeline: "menu:share:timeline",
                    onMenuShareAppMessage: "menu:share:appmessage",
                    onMenuShareQQ: "menu:share:qq",
                    onMenuShareWeibo: "menu:share:weiboApp",
                    onMenuShareQZone: "menu:share:QZone",
                    previewImage: "imagePreview",
                    getLocation: "geoLocation",
                    openProductSpecificView: "openProductViewWithPid",
                    addCard: "batchAddCard",
                    openCard: "batchViewCard",
                    chooseWXPay: "getBrandWCPayRequest",
                    openEnterpriseRedPacket: "getRecevieBizHongBaoRequest",
                    startSearchBeacons: "startMonitoringBeacons",
                    stopSearchBeacons: "stopMonitoringBeacons",
                    onSearchBeacons: "onBeaconsInRange",
                    consumeAndShareCard: "consumedShareCard",
                    openAddress: "editAddress"
                }, g = function() {
                    var e = {};
                    for (var t in m)
                        e[m[t]] = t;
                    return e
                }(), _ = e.document, v = _ ? _.title : "拼多多", S = navigator.userAgent.toLowerCase(), y = navigator.platform.toLowerCase(), A = !(!y.match("mac") && !y.match("win")), E = -1 != S.indexOf("wxdebugger"), C = -1 != S.indexOf("micromessenger"), b = -1 != S.indexOf("android"), I = -1 != S.indexOf("iphone") || -1 != S.indexOf("ipad"), T = function() {
                    var e = S.match(/micromessenger\/(\d+\.\d+\.\d+)/) || S.match(/micromessenger\/(\d+\.\d+)/);
                    return e ? e[1] : ""
                }(), w = {
                    initStartTime: p(),
                    initEndTime: 0,
                    preVerifyStartTime: 0,
                    preVerifyEndTime: 0
                }, N = {
                    version: 1,
                    appId: "",
                    initTime: 0,
                    preVerifyTime: 0,
                    networkType: "",
                    isPreVerifyOk: 1,
                    systemType: I ? 1 : b ? 2 : -1,
                    clientVersion: T,
                    url: encodeURIComponent(location.href)
                }, k = {}, R = {
                    _completes: []
                }, P = {
                    state: 0,
                    data: {}
                };
                d(function() {
                    w.initEndTime = p()
                });
                var D = !1
                  , L = []
                  , O = (f = {
                    config: function(e) {
                        k = e,
                        u("config", e);
                        var t = !1 !== k.check;
                        d(function() {
                            if (t)
                                n(m.config, {
                                    verifyJsApiList: l(k.jsApiList)
                                }, function() {
                                    R._complete = function(e) {
                                        w.preVerifyEndTime = p(),
                                        P.state = 1,
                                        P.data = e
                                    }
                                    ,
                                    R.success = function(e) {
                                        N.isPreVerifyOk = 0
                                    }
                                    ,
                                    R.fail = function(e) {
                                        R._fail ? R._fail(e) : P.state = -1
                                    }
                                    ;
                                    var e = R._completes;
                                    return e.push(function() {
                                        !function(e) {
                                            if (!(A || E || k.debug || T < "6.0.2" || N.systemType < 0)) {
                                                var t = new Image;
                                                N.appId = k.appId,
                                                N.initTime = w.initEndTime - w.initStartTime,
                                                N.preVerifyTime = w.preVerifyEndTime - w.preVerifyStartTime,
                                                O.getNetworkType({
                                                    isInnerInvoke: !0,
                                                    success: function(e) {
                                                        N.networkType = e.networkType;
                                                        var n = "https://open.weixin.qq.com/sdk/report?v=" + N.version + "&o=" + N.isPreVerifyOk + "&s=" + N.systemType + "&c=" + N.clientVersion + "&a=" + N.appId + "&n=" + N.networkType + "&i=" + N.initTime + "&p=" + N.preVerifyTime + "&u=" + N.url;
                                                        t.src = n
                                                    }
                                                })
                                            }
                                        }()
                                    }),
                                    R.complete = function(t) {
                                        for (var n = 0, a = e.length; n < a; ++n)
                                            e[n]();
                                        R._completes = []
                                    }
                                    ,
                                    R
                                }()),
                                w.preVerifyStartTime = p();
                            else {
                                P.state = 1;
                                for (var e = R._completes, a = 0, r = e.length; a < r; ++a)
                                    e[a]();
                                R._completes = []
                            }
                        }),
                        h()
                    },
                    ready: function(e) {
                        0 != P.state ? e() : (R._completes.push(e),
                        !C && k.debug && e())
                    },
                    error: function(e) {
                        T < "6.0.2" || (-1 == P.state ? e(P.data) : R._fail = e)
                    },
                    checkJsApi: function(e) {
                        n("checkJsApi", {
                            jsApiList: l(e.jsApiList)
                        }, (e._complete = function(e) {
                            if (b) {
                                var t = e.checkResult;
                                t && (e.checkResult = JSON.parse(t))
                            }
                            e = function(e) {
                                var t = e.checkResult;
                                for (var n in t) {
                                    var a = g[n];
                                    a && (t[a] = t[n],
                                    delete t[n])
                                }
                                return e
                            }(e)
                        }
                        ,
                        e))
                    },
                    onMenuShareTimeline: function(e) {
                        a(m.onMenuShareTimeline, {
                            complete: function() {
                                n("shareTimeline", {
                                    title: e.title || v,
                                    desc: e.title || v,
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href,
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareAppMessage: function(e) {
                        a(m.onMenuShareAppMessage, {
                            complete: function(t) {
                                "favorite" === t.scene ? n("sendAppMessage", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    link: e.link || location.href,
                                    img_url: e.imgUrl || "",
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }) : n("sendAppMessage", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    link: e.link || location.href,
                                    img_url: e.imgUrl || "",
                                    type: e.type || "link",
                                    data_url: e.dataUrl || ""
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareQQ: function(e) {
                        a(m.onMenuShareQQ, {
                            complete: function() {
                                n("shareQQ", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareWeibo: function(e) {
                        a(m.onMenuShareWeibo, {
                            complete: function() {
                                n("shareWeiboApp", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    onMenuShareQZone: function(e) {
                        a(m.onMenuShareQZone, {
                            complete: function() {
                                n("shareQZone", {
                                    title: e.title || v,
                                    desc: e.desc || "",
                                    img_url: e.imgUrl || "",
                                    link: e.link || location.href
                                }, e)
                            }
                        }, e)
                    },
                    startRecord: function(e) {
                        n("startRecord", {}, e)
                    },
                    stopRecord: function(e) {
                        n("stopRecord", {}, e)
                    },
                    onVoiceRecordEnd: function(e) {
                        a("onVoiceRecordEnd", e)
                    },
                    playVoice: function(e) {
                        n("playVoice", {
                            localId: e.localId
                        }, e)
                    },
                    pauseVoice: function(e) {
                        n("pauseVoice", {
                            localId: e.localId
                        }, e)
                    },
                    stopVoice: function(e) {
                        n("stopVoice", {
                            localId: e.localId
                        }, e)
                    },
                    onVoicePlayEnd: function(e) {
                        a("onVoicePlayEnd", e)
                    },
                    uploadVoice: function(e) {
                        n("uploadVoice", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    downloadVoice: function(e) {
                        n("downloadVoice", {
                            serverId: e.serverId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    translateVoice: function(e) {
                        n("translateVoice", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    chooseImage: function(e) {
                        n("chooseImage", {
                            scene: "1|2",
                            count: e.count || 9,
                            sizeType: e.sizeType || ["original", "compressed"],
                            sourceType: e.sourceType || ["album", "camera"]
                        }, (e._complete = function(e) {
                            if (b) {
                                var t = e.localIds;
                                t && (e.localIds = JSON.parse(t))
                            }
                        }
                        ,
                        e))
                    },
                    getLocation: function(e) {},
                    previewImage: function(e) {
                        n(m.previewImage, {
                            current: e.current,
                            urls: e.urls
                        }, e)
                    },
                    uploadImage: function(e) {
                        n("uploadImage", {
                            localId: e.localId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    downloadImage: function(e) {
                        n("downloadImage", {
                            serverId: e.serverId,
                            isShowProgressTips: 0 == e.isShowProgressTips ? 0 : 1
                        }, e)
                    },
                    getLocalImgData: function(e) {
                        !1 === D ? (D = !0,
                        n("getLocalImgData", {
                            localId: e.localId
                        }, (e._complete = function(e) {
                            if (D = !1,
                            L.length > 0) {
                                var t = L.shift();
                                wx.getLocalImgData(t)
                            }
                        }
                        ,
                        e))) : L.push(e)
                    },
                    getNetworkType: function(e) {
                        n("getNetworkType", {}, (e._complete = function(e) {
                            e = function(e) {
                                var t = e.errMsg;
                                e.errMsg = "getNetworkType:ok";
                                var n = e.subtype;
                                if (delete e.subtype,
                                n)
                                    e.networkType = n;
                                else {
                                    var a = t.indexOf(":")
                                      , r = t.substring(a + 1);
                                    switch (r) {
                                    case "wifi":
                                    case "edge":
                                    case "wwan":
                                        e.networkType = r;
                                        break;
                                    default:
                                        e.errMsg = "getNetworkType:fail"
                                    }
                                }
                                return e
                            }(e)
                        }
                        ,
                        e))
                    },
                    openLocation: function(e) {
                        n("openLocation", {
                            latitude: e.latitude,
                            longitude: e.longitude,
                            name: e.name || "",
                            address: e.address || "",
                            scale: e.scale || 28,
                            infoUrl: e.infoUrl || ""
                        }, e)
                    }
                },
                r()(f, "getLocation", function(e) {
                    e = e || {},
                    n(m.getLocation, {
                        type: e.type || "wgs84"
                    }, (e._complete = function(e) {
                        delete e.type
                    }
                    ,
                    e))
                }),
                r()(f, "hideOptionMenu", function(e) {
                    n("hideOptionMenu", {}, e)
                }),
                r()(f, "showOptionMenu", function(e) {
                    n("showOptionMenu", {}, e)
                }),
                r()(f, "closeWindow", function(e) {
                    n("closeWindow", {}, e = e || {})
                }),
                r()(f, "hideMenuItems", function(e) {
                    n("hideMenuItems", {
                        menuList: e.menuList
                    }, e)
                }),
                r()(f, "showMenuItems", function(e) {
                    n("showMenuItems", {
                        menuList: e.menuList
                    }, e)
                }),
                r()(f, "hideAllNonBaseMenuItem", function(e) {
                    n("hideAllNonBaseMenuItem", {}, e)
                }),
                r()(f, "showAllNonBaseMenuItem", function(e) {
                    n("showAllNonBaseMenuItem", {}, e)
                }),
                r()(f, "scanQRCode", function(e) {
                    n("scanQRCode", {
                        needResult: (e = e || {}).needResult || 0,
                        scanType: e.scanType || ["qrCode", "barCode"]
                    }, (e._complete = function(e) {
                        if (I) {
                            var t = e.resultStr;
                            if (t) {
                                var n = JSON.parse(t);
                                e.resultStr = n && n.scan_code && n.scan_code.scan_result
                            }
                        }
                    }
                    ,
                    e))
                }),
                r()(f, "openAddress", function(e) {
                    n(m.openAddress, {}, (e._complete = function(e) {
                        e = function(e) {
                            return e.postalCode = e.addressPostalCode,
                            delete e.addressPostalCode,
                            e.provinceName = e.proviceFirstStageName,
                            delete e.proviceFirstStageName,
                            e.cityName = e.addressCitySecondStageName,
                            delete e.addressCitySecondStageName,
                            e.countryName = e.addressCountiesThirdStageName,
                            delete e.addressCountiesThirdStageName,
                            e.detailInfo = e.addressDetailInfo,
                            delete e.addressDetailInfo,
                            e
                        }(e)
                    }
                    ,
                    e))
                }),
                r()(f, "openProductSpecificView", function(e) {
                    n(m.openProductSpecificView, {
                        pid: e.productId,
                        view_type: e.viewType || 0,
                        ext_info: e.extInfo
                    }, e)
                }),
                r()(f, "addCard", function(e) {
                    for (var t = e.cardList, a = [], r = 0, i = t.length; r < i; ++r) {
                        var o = t[r]
                          , s = {
                            card_id: o.cardId,
                            card_ext: o.cardExt
                        };
                        a.push(s)
                    }
                    n(m.addCard, {
                        card_list: a
                    }, (e._complete = function(e) {
                        var t = e.card_list;
                        if (t) {
                            for (var n = 0, a = (t = JSON.parse(t)).length; n < a; ++n) {
                                var r = t[n];
                                r.cardId = r.card_id,
                                r.cardExt = r.card_ext,
                                r.isSuccess = !!r.is_succ,
                                delete r.card_id,
                                delete r.card_ext,
                                delete r.is_succ
                            }
                            e.cardList = t,
                            delete e.card_list
                        }
                    }
                    ,
                    e))
                }),
                r()(f, "chooseCard", function(e) {
                    n("chooseCard", {
                        app_id: k.appId,
                        location_id: e.shopId || "",
                        sign_type: e.signType || "SHA1",
                        card_id: e.cardId || "",
                        card_type: e.cardType || "",
                        card_sign: e.cardSign,
                        time_stamp: e.timestamp + "",
                        nonce_str: e.nonceStr
                    }, (e._complete = function(e) {
                        e.cardList = e.choose_card_info,
                        delete e.choose_card_info
                    }
                    ,
                    e))
                }),
                r()(f, "openCard", function(e) {
                    for (var t = e.cardList, a = [], r = 0, i = t.length; r < i; ++r) {
                        var o = t[r]
                          , s = {
                            card_id: o.cardId,
                            code: o.code
                        };
                        a.push(s)
                    }
                    n(m.openCard, {
                        card_list: a
                    }, e)
                }),
                r()(f, "consumeAndShareCard", function(e) {
                    n(m.consumeAndShareCard, {
                        consumedCardId: e.cardId,
                        consumedCode: e.code
                    }, e)
                }),
                r()(f, "chooseWXPay", function(e) {
                    n(m.chooseWXPay, s(e), e)
                }),
                r()(f, "openEnterpriseRedPacket", function(e) {
                    n(m.openEnterpriseRedPacket, s(e), e)
                }),
                r()(f, "startSearchBeacons", function(e) {
                    n(m.startSearchBeacons, {
                        ticket: e.ticket
                    }, e)
                }),
                r()(f, "stopSearchBeacons", function(e) {
                    n(m.stopSearchBeacons, {}, e)
                }),
                r()(f, "onSearchBeacons", function(e) {
                    a(m.onSearchBeacons, e)
                }),
                r()(f, "openEnterpriseChat", function(e) {
                    n("openEnterpriseChat", {
                        useridlist: e.userIds,
                        chatname: e.groupName
                    }, e)
                }),
                r()(f, "launchMiniProgram", function(e) {
                    n("launchMiniProgram", {
                        targetAppId: e.targetAppId,
                        path: function(e) {
                            if ("string" == typeof e && e.length > 0) {
                                var t = e.split("?")[0]
                                  , n = e.split("?")[1];
                                return t += ".html",
                                void 0 !== n ? t + "?" + n : t
                            }
                        }(e.path),
                        envVersion: e.envVersion
                    }, e)
                }),
                r()(f, "miniProgram", {
                    navigateBack: function(e) {
                        e = e || {},
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "navigateBack",
                                arg: {
                                    delta: e.delta || 1
                                }
                            }, e)
                        })
                    },
                    navigateTo: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "navigateTo",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    redirectTo: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "redirectTo",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    switchTab: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "switchTab",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    reLaunch: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "reLaunch",
                                arg: {
                                    url: e.url
                                }
                            }, e)
                        })
                    },
                    postMessage: function(e) {
                        d(function() {
                            n("invokeMiniProgramAPI", {
                                name: "postMessage",
                                arg: e.data || {}
                            }, e)
                        })
                    },
                    getEnv: function(t) {
                        d(function() {
                            t({
                                miniprogram: "miniprogram" === e.__wxjs_environment
                            })
                        })
                    }
                }),
                f)
                  , M = 1
                  , U = {};
                return _.addEventListener("error", function(e) {
                    if (!b) {
                        var t = e.target
                          , n = t.tagName
                          , a = t.src;
                        if (("IMG" == n || "VIDEO" == n || "AUDIO" == n || "SOURCE" == n) && -1 != a.indexOf("wxlocalresource://")) {
                            e.preventDefault(),
                            e.stopPropagation();
                            var r = t["wx-id"];
                            if (r || (r = M++,
                            t["wx-id"] = r),
                            U[r])
                                return;
                            U[r] = !0,
                            wx.ready(function() {
                                wx.getLocalImgData({
                                    localId: a,
                                    success: function(e) {
                                        t.src = e.localData
                                    }
                                })
                            })
                        }
                    }
                }, !0),
                _.addEventListener("load", function(e) {
                    if (!b) {
                        var t = e.target
                          , n = t.tagName;
                        if (t.src,
                        "IMG" == n || "VIDEO" == n || "AUDIO" == n || "SOURCE" == n) {
                            var a = t["wx-id"];
                            a && (U[a] = !1)
                        }
                    }
                }, !0),
                O && (e.wx = e.jWeixin = O),
                O
            }
        })
    },
    Yyve: function(e, t, n) {},
    ZNKI: function(e, t, n) {},
    ZVxM: function(e, t, n) {
        "use strict";
        function a() {
            var e = {
                1: 1,
                2: .5,
                4: .25,
                5: .2,
                10: .1
            }
              , t = 1
              , n = 1;
            if (window.__CMT_AMPLIFY_RATE__) {
                var a = window.__CMT_AMPLIFY_RATE__;
                e[a] ? (t = +a,
                n = e[a]) : console.warn("cmt放大倍数${rate}不合法支持1,2,4,5,10")
            }
            return {
                amplifyRate: t,
                sampleRate: n
            }
        }
        n.d(t, "a", function() {
            return a
        })
    },
    b5fu: function(e, t, n) {
        "use strict";
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("EJiy")
          , o = n.n(i)
          , s = n("3OdE").a.constant
          , c = s.ShareChannel;
        function l(e, t) {
            return "constructor" === e && "function" == typeof t || "__proto__" === e
        }
        var u = {
            call: function(e) {
                if (e) {
                    for (var t = [], n = 1; n < arguments.length; ++n)
                        t.push(arguments[n]);
                    e.apply(this, t)
                }
            },
            format: function(e) {
                for (var t = [], n = 1; n < arguments.length; ++n)
                    t.push(arguments[n]);
                return e.replace(/{(\d+)}/g, function(e, n) {
                    return 0 === t[n] ? 0 : t[n] || ""
                })
            },
            removeArrayItem: function(e, t) {
                if (this.isArray(t))
                    for (var n = 0; n < t.length; n++) {
                        var a = e.indexOf(t[n]);
                        a >= 0 && e.splice(a, 1)
                    }
                else {
                    var r = e.indexOf(t);
                    r >= 0 && e.splice(r, 1)
                }
                return e
            },
            isArray: function(e) {
                return "[object Array]" === Object.prototype.toString.call(e)
            },
            saveToLocalStorage: function(e, t) {
                null != e && "undefined" != typeof localStorage && (null == t ? localStorage.removeItem(e) : localStorage.setItem(e, t))
            },
            saveToSessionStorage: function(e, t) {
                null != e && "undefined" != typeof sessionStorage && (null == t ? sessionStorage.removeItem(e) : sessionStorage.setItem(e, t))
            },
            loadFromSessionStorage: function(e) {
                if (null != e && "undefined" != typeof sessionStorage)
                    return sessionStorage.getItem(e)
            },
            httpsSafe: function(e) {
                if (!e)
                    return e;
                var t = !1;
                return t = !(location || {}).href.match(/^https?:/),
                e.replace(/^https?:\/\//, t ? "http://" : "//")
            },
            getCookies: function() {
                for (var e = (document.cookie || "").split("; "), t = {}, n = 0; n < e.length; n++) {
                    var a = e[n].indexOf("=")
                      , r = e[n].substring(0, a)
                      , i = e[n].substring(a + 1);
                    t[r] || (t[r] = []),
                    t[r].push(i)
                }
                return t
            },
            getCookieByName: function(e) {
                var t = ""
                  , n = this.getCookies();
                for (var a in n)
                    if (a == e) {
                        t = n[a][0];
                        break
                    }
                return t
            },
            setCookie: function(e) {
                var t = this.getCookies();
                for (var n in e) {
                    var a = e[n]
                      , r = n + "="
                      , i = new Date;
                    if (a) {
                        var s = 864e7
                          , c = "/";
                        "object" === (void 0 === a ? "undefined" : o()(a)) && (s = a.msec || s,
                        c = a.path || c,
                        a = a.value),
                        i.setTime(i.getTime() + s),
                        r += a + "; path=" + c + "; expires=" + i.toGMTString(),
                        document.cookie = r
                    } else {
                        i.setTime(i.getTime() - 1);
                        var l = "; path=/; expires=" + i.toGMTString();
                        if (t[n])
                            for (var u = 0; u < t[n].length; u++)
                                document.cookie = r + t[n][u] + l;
                        else
                            document.cookie = r + l
                    }
                }
            },
            deleteCookie: function(e) {
                "undefined" != typeof window && (document.cookie = e + "=; Max-Age=-99999999;")
            },
            isAscii: function(e) {
                if (!e)
                    return !1;
                for (var t = !0, n = 0; n < e.length; n++)
                    e.charCodeAt(n) > 127 && (t = !1);
                return t
            },
            clearInvaildCookie: function() {
                var e = this;
                if ("undefined" != typeof window) {
                    var t = [];
                    document.cookie.split(";").forEach(function(n) {
                        var a = n.split("=");
                        e.isAscii(n) || t.push(a[0])
                    }),
                    t.forEach(function(t) {
                        e.deleteCookie(t.trim())
                    })
                }
            },
            getRandomString: function(e) {
                e = e || 32;
                for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = t.length, a = "", r = 0; r < e; r++)
                    a += t.charAt(Math.floor(Math.random() * n));
                return a
            },
            getRandomInteger: function(e) {
                var t = 0
                  , n = 0;
                if ("number" == typeof e) {
                    if (e < 1)
                        return 0;
                    t = Math.pow(10, e - 1),
                    n = Math.pow(10, e) - 1
                } else
                    t = (e = e || {}).min || 0,
                    n = e.max || 0;
                return Math.floor(Math.random() * (n - t + 1) + t)
            },
            getUIDback_: function(e) {
                var t = "0123456789abcdefghijklmnopqrstuvwxyz"
                  , n = t.length
                  , a = 0
                  , r = 1;
                if ((e = e || "").length > 0)
                    for (var i = e.length - 1; i >= 0; i--)
                        a += t.indexOf(e[i]) * r,
                        r *= n;
                return a
            },
            getSelfUID: function() {
                if ("undefined" != typeof localStorage) {
                    var e = localStorage.getItem(s.LocalStorageKey.UID);
                    return (e || "").toString().match(/[0-9]{10}/) ? (localStorage.setItem(s.LocalStorageKey.UID, parseInt(e, 10).toString(36)),
                    e) : this.getUIDback_(e)
                }
            },
            getValueFromUserAgent: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                t || "undefined" == typeof navigator || (t = navigator.userAgent);
                var n = (t = t.toLowerCase()).indexOf(e);
                if (n < 0)
                    return null;
                var a = t.indexOf(" ", n);
                return a < 0 && (a = t.length),
                t.substring(n + e.length, a)
            },
            pick: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                return e = e || {},
                t.reduce(function(t, n) {
                    var a = e[n];
                    return void 0 !== a && (t[n] = a),
                    t
                }, {})
            },
            isEmptyObject: function(e) {
                return 0 === r()(e).length
            },
            getAvatarURL: function(e, t, n) {
                return e = this.httpsSafe(e || ""),
                n = n || 100,
                0 === e.length ? this.httpsSafe(t) : e.indexOf("avatar.yangkeduo.com") >= 0 ? [e.split("?")[0], "x-oss-process=image/resize,w_" + n].join("?") : "/0" === e.substr(-2, 2) ? e.substring(0, e.length - 1) + "132" : e
            },
            extend: function() {
                for (var e = {}, t = 0; t < arguments.length; t++)
                    if ("object" === o()(arguments[t]))
                        for (var n in arguments[t])
                            null != n && arguments[t].hasOwnProperty(n) && !l(n, e[n]) && (e[n] = arguments[t][n]);
                return e
            },
            merge: function(e, t) {
                if (null == e || null == t)
                    return t;
                for (var n in e)
                    "function" == typeof e[n] || l(n, t[n]) || (Array.isArray(e[n]) ? t[n] = e[n].concat() : "object" === o()(e[n]) ? (null == t[n] && (t[n] = {}),
                    this.merge(e[n], t[n])) : t[n] = e[n]);
                return t
            },
            bindShareCallback: function(e, t, n, a, r, i) {
                var o = e || {}
                  , s = function(e) {
                    t ? t(e) : n && n(e)
                }
                  , l = function(e) {
                    t ? t(e) : a && a(e)
                }
                  , u = r || {}
                  , p = {
                    appMessageShareSuccess: c.AppMessage,
                    timelineShareSuccess: c.Timeline,
                    qqShareSuccess: c.QQ,
                    qqZoneShareSuccess: c.QQZone,
                    qqWeiboShareSuccess: c.QQWeibo,
                    sinaWeiboShareSuccess: c.SinaWeibo
                }
                  , d = {
                    appMessageShareCancel: c.AppMessage,
                    timelineShareCancel: c.Timeline,
                    qqShareCancel: c.QQ,
                    qqZoneShareCancel: c.QQZone,
                    qqWeiboShareCancel: c.QQWeibo,
                    sinaWeiboShareCancel: c.SinaWeibo
                };
                if (t || n)
                    for (var h in p)
                        o[h] = function(e) {
                            return function() {
                                s(u[e] || p[e])
                            }
                        }(h);
                if (t || a)
                    for (var f in d)
                        o[f] = function(e) {
                            return function() {
                                l(u[e] || d[e])
                            }
                        }(f);
                if (i)
                    for (var m in i)
                        o[m] = i[m];
                return o
            },
            joinObjKeyAndValue: function(e, t, n) {
                if (!e || !t || !n)
                    return null;
                var a = [];
                for (var r in e)
                    "string" != typeof e[r] && "number" != typeof e[r] || a.push(r.toString() + t + e[r]);
                return a.join(n)
            },
            isFunc: function(e) {
                return "function" == typeof e
            },
            isFunction: function(e) {
                return this.isFunc(e)
            },
            getStringCharLength: function(e) {
                for (var t = 0, n = 0; n < e.length; n++)
                    e.charCodeAt(n) < 0 || e.charCodeAt(n) > 255 ? t += 2 : t += 1;
                return t
            },
            utfStrTruncation: function(e, t, n) {
                if (n = n || "...",
                this.getStringCharLength(e) <= t)
                    return e;
                for (var a = e, r = 0, i = 0; r < e.length; r++)
                    if (e.charCodeAt(r) < 0 || e.charCodeAt(r) > 255 ? i += 2 : i += 1,
                    i > t) {
                        a = e.slice(0, r) + n;
                        break
                    }
                return a
            },
            compareVersion: function(e, t) {
                for (var n = function(e) {
                    var t = [];
                    return null == e || e.length <= 0 ? t : (e.split(".").forEach(function(e) {
                        t.push(parseInt(e))
                    }),
                    t)
                }, a = n(e), r = n(t), i = Math.max(a.length, r.length), o = 0; o < i; ++o) {
                    var s = parseInt(a[o] || "0")
                      , c = parseInt(r[o] || "0");
                    if (s != c)
                        return s - c
                }
                return 0
            },
            getWechatVersion: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                e || "undefined" == typeof navigator || (e = navigator.userAgent);
                var t = this.getValueFromUserAgent("micromessenger/", e);
                return null === t && (t = ""),
                t
            },
            animate: function(e, t, n, a) {
                var r = this
                  , i = 0;
                e.length || (e = [e]);
                for (var o = function(e, t, n, a, r, i, o) {
                    if ("undefined" != typeof window) {
                        var s = n.x
                          , c = n.y
                          , l = a.x
                          , u = a.y
                          , p = Date.now()
                          , d = p + r;
                        o = o || function(e) {
                            return e * (2 - e)
                        }
                        ;
                        var h = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame || function(e) {
                            window.setTimeout(e, 1e3 / 60)
                        }
                          , f = function(n, a) {
                            t.call(e, n, a)
                        };
                        !function e() {
                            var t = Date.now();
                            if (t >= d)
                                return f(l, u),
                                void i();
                            var n = o(t = (t - p) / r);
                            f((l - s) * n + s, (u - c) * n + c),
                            h(e)
                        }()
                    }
                }, s = function() {
                    ++i >= e.length && r.call(a)
                }, c = 0; c < e.length; ++c)
                    o(e[c], t.transFunc, t.start, t.dest, n, s, t.easingFn)
            },
            getCompleteLotteryHostname: function(e) {
                return ["m.hutaojie.com", "panduoduo.yangkeduo.com"].indexOf(e) >= 0 ? e : s.CompleteLotteryHostname
            }
        };
        t.a = u
    },
    b6XL: function(e, t, n) {
        "use strict";
        var a = n("SJUw")
          , r = n.n(a)
          , i = n("KoDT")
          , o = n("h3qu")
          , s = {};
        s = Object(i.b)(navigator.userAgent);
        var c = n("q1tI")
          , l = n.n(c)
          , u = n("2b+V")
          , p = n("hrUn")
          , d = n("M24Y")
          , h = void 0;
        var f = null;
        function m() {
            Object(u.a)(f, h || (h = document.createElement("div"),
            document.body.appendChild(h),
            h))
        }
        function g(e, t) {
            var n = t.duration
              , a = t.onClose
              , r = t.isHtml;
            f = l.a.createElement(d.a, {
                key: "" + Math.ceil(Math.random() * Date.now()),
                duration: n,
                onTimeout: function() {
                    return function(e) {
                        f = null,
                        m(),
                        e && e()
                    }(a)
                },
                PortalComponent: null
            }, l.a.createElement(p.a, null, r ? l.a.createElement("div", {
                dangerouslySetInnerHTML: {
                    __html: e
                }
            }) : e)),
            m()
        }
        function _(e, t) {
            g(e, t)
        }
        n.d(t, "a", function() {
            return E
        });
        var v = 2e3
          , S = 1;
        function y(e) {
            return 1e3 * e === v && function() {
                if (s.platform === o.a.PddIOS)
                    return !0;
                if (s.platform === o.a.PddAndroid)
                    return s.isVersionGreaterThanEqual("4.75.0");
                return !1
            }()
        }
        var A = 2;
        function E(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            t.duration = t.duration || A,
            y(t.duration) ? function(e, t) {
                r.a.callNative("JSAlert", "toast", {
                    message: e,
                    type: S
                }, function() {
                    setTimeout(function() {
                        t.onClose && t.onClose()
                    }, v)
                }, function() {
                    _(e, t)
                })
            }(e, t) : _(e, t)
        }
    },
    b9VB: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n("P2sY")
              , r = n.n(a)
              , i = n("gDS+")
              , o = n.n(i)
              , s = n("iCc5")
              , c = n.n(s)
              , l = n("V7oC")
              , u = n.n(l)
              , p = n("fkZF")
              , d = n("xJ31")
              , h = n("0P1e")
              , f = n("KoDT")
              , m = n("h3qu")
              , g = n("MpJ2")
              , _ = n("ZVxM")
              , v = Object(f.a)()
              , S = {
                unknown: 0,
                ios: 1,
                android: 2,
                wechat: 3,
                weibo: 4,
                qq: 5
            }
              , y = function() {
                function t() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    c()(this, t);
                    var n = Date.now()
                      , a = Object(p.a)(6);
                    this.data = {
                        v: 1,
                        t: n,
                        r: a,
                        c: Object(d.a)(n + "-" + a),
                        d: {
                            t: Date.now(),
                            pn: e.pn || this.getPageName(),
                            n: 0,
                            pl: S[v.platform] || 0,
                            rts: this.getRts(),
                            e: {}
                        }
                    }
                }
                return u()(t, [{
                    key: "getPageName",
                    value: function() {
                        return window.location.origin + window.location.pathname
                    }
                }, {
                    key: "getRts",
                    value: function() {
                        var e = window.performance;
                        if (!e || !e.timing)
                            return [];
                        var t = e.timing;
                        return [t.navigationStart, t.redirectStart, t.redirectEnd, t.fetchStart, t.domainLookupStart, t.domainLookupEnd, t.connectStart, t.secureConnectionStart, t.connectEnd, t.requestStart, t.responseStart, t.unloadEventStart, t.unloadEventEnd, t.responseEnd, t.domLoading, t.domInteractive, t.domContentLoadedEventStart, t.domContentLoadedEventEnd, t.domComplete, t.loadEventStart, t.loadEventEnd]
                    }
                }, {
                    key: "send",
                    value: function() {
                        var t = this
                          , n = Object(_.a)();
                        Math.random() > n.sampleRate || Object(h.a)().then(function(a) {
                            t.data.d.n = a,
                            t.data.d.r = n.amplifyRate;
                            var i = {
                                method: "POST",
                                body: o()(t.data),
                                data: o()(t.data),
                                headers: {
                                    "Content-Type": "application/json;charset=UTF-8"
                                },
                                credentials: "include"
                            }
                              , s = "https://cmta.yangkeduo.com/api/page";
                            v.isNativePlatform ? (r()(i, {
                                url: s
                            }),
                            Object(g.i)("JSNetwork", "request", i).catch(function(e) {
                                if (v.platform === m.a.PddAndroid && Object(m.c)(v.version, "4.78.0") >= 0)
                                    throw e
                            })) : e(s, i).catch(function(e) {
                                throw new Error("cmt report error " + o()(e.message ? e.message : null))
                            })
                        })
                    }
                }]),
                t
            }();
            t.a = y
        }
        ).call(this, n("BlQd"))
    },
    c5EO: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = n("+zrp")
          , g = n("u16y")
          , _ = n("tWR7")
          , v = n("ii9O")
          , S = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "gotoApp",
                value: function() {
                    var e = {
                        src: "weixin",
                        campaign: "gzh",
                        cid: "grzx"
                    };
                    _.a.buildQuery(e),
                    _.a.buildQuery(e);
                    v.a.forward("download.html?" + _.a.buildQuery(e))
                }
            }, {
                key: "render",
                value: function() {
                    var e = this
                      , t = this.props
                      , n = [];
                    return t.desc && t.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("li", {
                            key: t,
                            dangerouslySetInnerHTML: {
                                __html: e
                            }
                        }))
                    }),
                    f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        }
                    }, f.a.createElement("div", {
                        className: "bg-fill"
                    }), f.a.createElement("div", {
                        className: "alert-app-download-head"
                    }, f.a.createElement("img", {
                        id: "alert-app-download-img",
                        src: t.img
                    }), f.a.createElement("div", {
                        id: "alert-app-download"
                    }, f.a.createElement("div", {
                        className: "alert-goto-app-text"
                    }, f.a.createElement("div", {
                        className: "alert-goto-app-desc"
                    }, "前往拼多多App，领888元新人红包"), f.a.createElement("div", {
                        className: "alert-goto-app-tips"
                    }, "App内确认收货还有红包可领取哦")), f.a.createElement("div", {
                        className: "alert-goto-app-btnContainer"
                    }, f.a.createElement("div", {
                        className: "alert-goto-app-cancel",
                        onClick: function(t) {
                            return e.clickHide()
                        }
                    }, "收起"), f.a.createElement("div", {
                        className: "alert-goto-app-confirm",
                        onClick: this.gotoApp
                    }, "前往App")))))
                }
            }]),
            t
        }(m.a);
        S.defaultProps = {
            desc: ["下载 APP", '立即领取 <span class="redPacket">888 元新人红包</span>'],
            confirm: "立即前往",
            checkbox: "不再提示",
            closeButton: g.a.getCDNImgURL("jsalert/alert_app_download_close_v2.png"),
            img: g.a.getCDNImgURL("base/alert_go_to_app.png"),
            clickBgDisabled: !0
        },
        t.default = S
    },
    "cz+l": function(e, t, n) {},
    fkZF: function(e, t, n) {
        "use strict";
        function a() {
            for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21, t = ""; t.length < e; )
                t += Math.random().toString(36).slice(2);
            return t.slice(0, e)
        }
        n.d(t, "a", function() {
            return a
        })
    },
    gV2r: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return i
        });
        var a = n("vDqi")
          , r = n.n(a)
          , i = function(e) {
            var t = r.a.create(e);
            return {
                http: t,
                usePlugins: function(e) {
                    return o(t, e)
                }
            }
        }
          , o = function(e, t) {
            return t.map(function(t) {
                return {
                    request: e.interceptors.request.use(t.request, t.requestError),
                    response: e.interceptors.response.use(t.response, t.responseError)
                }
            })
        }
    },
    h3qu: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return r
        }),
        n.d(t, "b", function() {
            return i
        }),
        n.d(t, "e", function() {
            return o
        }),
        n.d(t, "i", function() {
            return s
        }),
        n.d(t, "c", function() {
            return c
        }),
        n.d(t, "k", function() {
            return l
        }),
        n.d(t, "d", function() {
            return u
        }),
        n.d(t, "f", function() {
            return d
        }),
        n.d(t, "g", function() {
            return h
        }),
        n.d(t, "h", function() {
            return f
        }),
        n.d(t, "j", function() {
            return m
        });
        var a = {
            MiniProgram: /miniprogram/i,
            WeChat: /MicroMessenger/i,
            QQ: /QQ\/[\d\.]+\s+/i,
            QQAndQzone: /(QQ\/[\d\.]+\s+)|Qzone/i,
            QQApp: /QQ\//i,
            Weibo: /Weibo/i,
            Ios: /iphone|ipad|ipod/i,
            IosVersion: /os (\d+)_(\d+)_?(\d+)?/i,
            Android: /Android/i,
            AndroidVersion: /Android (\d+).?(\d+)?.?(\d+)?/i,
            AndroidNative: /phh_android_version/i,
            IosNative: /phh_ios_version/i,
            Mobile: /Android|webOS|iPhone|iPad|iPod/i,
            MaJiaBaoAndroid: /mjt_version/i,
            AndroidNativeVersion: /phh_android_version\/([^\s]+)\s*/i,
            IosNativeVersion: /phh_ios_version\/([^\s]+)\s*/i,
            MecoWebViewCore: /MecoCore\/(\d)/i,
            MecoWebViewSdk: /MecoSDK\/(\d)/i
        }
          , r = {
            Unknown: "unknown",
            PddIOS: "ios",
            PddAndroid: "android",
            MaJiaBaoAndroid: "mjtAndroid",
            PDDTinyAndorid: "tinyAndroid",
            WeChat: "wechat",
            Weibo: "weibo",
            QQ: "qq",
            QQApp: "qqapp",
            WxApp: "wxapp"
        }
          , i = {
            Android: "android",
            IOS: "ios",
            Unknown: "unknown"
        };
        function o(e, t) {
            var n = t === r.PddAndroid ? a.AndroidNativeVersion : a.IosNativeVersion
              , i = e.match(n);
            return i && i[1] || ""
        }
        function s(e) {
            return a.MecoWebViewCore.test(e) && a.MecoWebViewSdk.test(e)
        }
        function c(e, t) {
            [e, t].forEach(function(e) {
                if ("string" != typeof e)
                    throw new TypeError("Invalid argument expected string")
            });
            for (var n = function(e) {
                return e.split(".").map(function(e) {
                    return parseInt(e, 10) || 0
                })
            }, a = n(e), r = n(t), i = Math.max(a.length, r.length), o = 0; o < i; ++o) {
                var s = a[o] || 0
                  , c = r[o] || 0;
                if (s !== c)
                    return s - c
            }
            return 0
        }
        function l() {
            return "amcomponent:" === window.location.protocol
        }
        function u(e, t, n) {
            return void 0 === e[t] && (e[t] = n),
            e[t]
        }
        function p() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return a.MiniProgram.test(e)
        }
        function d() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return a.AndroidNative.test(e) ? e.includes("app_type/tiny") ? r.PDDTinyAndorid : r.PddAndroid : a.IosNative.test(e) ? r.PddIOS : a.WeChat.test(e) ? p(e) ? r.WxApp : r.WeChat : a.Weibo.test(e) ? r.Weibo : a.QQApp.test(e) && p(e) ? r.QQApp : a.QQAndQzone.test(e) ? r.QQ : a.MaJiaBaoAndroid.test(e) ? r.MaJiaBaoAndroid : r.Unknown
        }
        function h(e) {
            return a.Ios.test(e) ? i.IOS : a.Android.test(e) ? i.Android : i.Unknown
        }
        function f(e) {
            var t = h(e)
              , n = "";
            if (t === i.IOS && (n = a.IosVersion),
            t === i.Android && (n = a.AndroidVersion),
            n) {
                var r = e.match(n);
                return (r ? [r[1], r[2], r[3]].map(function(e) {
                    return e ? parseInt(e, 10) : 0
                }) : []).join(".")
            }
            return ""
        }
        function m() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return a.Mobile.test(e)
        }
    },
    hQH6: function(e, t, n) {
        "use strict";
        var a = n("sk9p")
          , r = n.n(a)
          , i = n("P2sY")
          , o = n.n(i)
          , s = n("iCc5")
          , c = n.n(s)
          , l = n("V7oC")
          , u = n.n(l)
          , p = n("Yz+Y")
          , d = n.n(p)
          , h = n("EJiy")
          , f = n.n(h)
          , m = n("uSI5");
        var g = new (function() {
            function e() {
                c()(this, e),
                this.data = {}
            }
            return u()(e, [{
                key: "register",
                value: function(e, t) {
                    this.data[e] ? o()(this.data[e], t) : this.data[e] = t
                }
            }, {
                key: "matchModel",
                value: function(e) {
                    var t = e.code
                      , n = e.uid
                      , a = e.model
                      , i = a.whiteList
                      , o = void 0 === i ? [] : i
                      , s = a.blackList
                      , c = void 0 === s ? [] : s
                      , l = (a.key,
                    a.range);
                    if (o.indexOf(n) >= 0)
                        return !0;
                    if (c.indexOf(n) >= 0)
                        return !1;
                    if (function(e) {
                        return "number" == typeof e
                    }(l))
                        return t < l;
                    var u = r()(l, 2)
                      , p = u[0]
                      , d = u[1];
                    return t >= p && t < d
                }
            }, {
                key: "enabled",
                value: function(e) {
                    (this.data[e] || (this.data[e] = {})).enabled = !0
                }
            }, {
                key: "disabled",
                value: function(e) {
                    (this.data[e] || (this.data[e] = {})).enabled = !1
                }
            }, {
                key: "isGrey",
                value: function(e) {
                    var t = e.name
                      , n = e.key
                      , a = e.uid
                      , r = this.data[t];
                    if (!r)
                        return !1;
                    if (r.enabled)
                        return !0;
                    a = a || function() {
                        var e = 0;
                        if ("undefined" == typeof window)
                            return e;
                        var t = localStorage.getItem("0e4f9612e0fbe579") || "";
                        if (String(t).match(/[0-9]{10}/) ? e = t : t && (e = parseInt(t, 36)),
                        !e) {
                            var n = document.cookie.split(";").reduce(function(e, t) {
                                var n = t.split("=");
                                return e[String(n[0]).trim()] = n[1],
                                e
                            }, {}).pdd_user_id;
                            n && (e = parseInt(n, 10))
                        }
                        return e
                    }();
                    var i = r.salt
                      , o = void 0 === i ? "" : i
                      , s = r.bucketCount
                      , c = void 0 === s ? 100 : s
                      , l = r.defaultModel
                      , u = r.mode
                      , p = void 0 === u ? "hash" : u
                      , h = r.models
                      , g = void 0 === h ? [] : h;
                    if (function(e) {
                        if ("object" !== (void 0 === e ? "undefined" : f()(e)) || null === e)
                            return !1;
                        for (var t = e; null !== d()(t); )
                            t = d()(t);
                        return d()(e) === t
                    }(g) && (g = [g]),
                    !a)
                        return !(!l || n !== l);
                    var _ = void 0;
                    _ = "num" === p ? function(e, t) {
                        return parseInt(e) % t
                    }(a, c) : function(e, t, n) {
                        return Object(m.b)(e, t, n)
                    }(c, o, a);
                    for (var v = 0; v < g.length; v++) {
                        var S = g[v]
                          , y = S.key
                          , A = this.matchModel({
                            code: _,
                            uid: a,
                            model: S
                        });
                        if (n && A && y === n)
                            return !0;
                        if (!n && A)
                            return !0;
                        if (A && y !== n)
                            return !1
                    }
                    return !(!l || n !== l)
                }
            }]),
            e
        }());
        t.a = g
    },
    hfGb: function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n("gDS+")
              , r = n.n(a)
              , i = n("4d7F")
              , o = n.n(i)
              , s = n("b5fu")
              , c = n("9vQ7")
              , l = n("uf4C")
              , u = n("Fcpp")
              , p = l.a.getInstance()
              , d = {
                unknown: 0,
                wifi: 1,
                "2g": 2,
                "3g": 3,
                "4g": 4
            }
              , h = {
                getNetWorkType: function() {
                    var e = "unknown";
                    return new o.a(function(t, n) {
                        window.WeixinJSBridge && window.wx && window.wx.getNetworkType ? window.wx.ready(function() {
                            window.wx.getNetworkType({
                                success: function(n) {
                                    n && n.networkType && (e = n.networkType),
                                    t(e)
                                },
                                fail: function() {
                                    t(e)
                                }
                            })
                        }) : (navigator && navigator.connection && (e = navigator.connection.type || "unknown"),
                        t(e))
                    }
                    )
                },
                tracking: function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                      , n = {
                        1: 1,
                        2: .5,
                        4: .25,
                        5: .2,
                        10: .1
                    }
                      , a = 1
                      , i = 1;
                    if (window.__CMT_AMPLIFY_RATE__) {
                        var o = window.__CMT_AMPLIFY_RATE__;
                        if (n[o])
                            a = +o,
                            i = n[o];
                        else {
                            var l = {
                                op: "real_error",
                                page_url: location.href,
                                error_message: "cmt放大倍数" + o + "不合法支持1,2,4,5,10"
                            };
                            u.a.trackingRecord(l)
                        }
                    }
                    if (!(Math.random() > i)) {
                        var h = t.requestTime
                          , f = t.resTimeConsume
                          , m = t.reqData
                          , g = t.resData
                          , _ = t.apiUrl
                          , v = t.statusCode
                          , S = t.cmtURL
                          , y = 0
                          , A = 0;
                        m && (y = r()(m).length),
                        g && (A = r()(g).length);
                        var E = s.a.getRandomInteger(6);
                        this.getNetWorkType().then(function(t) {
                            var n = {
                                v: 1,
                                t: h,
                                r: E,
                                c: Object(c.a)(h + "-" + E),
                                d: {
                                    t: Date.now(),
                                    tu: _,
                                    n: d[t] || 0,
                                    c: v,
                                    r: a,
                                    rt: f,
                                    q: y,
                                    p: A,
                                    e: {
                                        uid: s.a.getSelfUID(),
                                        page_id: p.getPageID(),
                                        model: navigator.userAgent
                                    }
                                }
                            }
                              , i = {
                                method: "POST",
                                body: r()(n),
                                headers: {
                                    "Content-Type": "application/json;charset=UTF-8"
                                },
                                credentials: "include"
                            };
                            e(S, i)
                        })
                    }
                }
            };
            t.a = h
        }
        ).call(this, n("BlQd"))
    },
    hrUn: function(e, t, n) {
        "use strict";
        var a = n("QbLZ")
          , r = n.n(a)
          , i = n("jo6Y")
          , o = n.n(i)
          , s = n("q1tI")
          , c = n.n(s)
          , l = n("17x9")
          , u = n.n(l)
          , p = n("TSYQ")
          , d = n.n(p)
          , h = n("510F")
          , f = n("Ddkk")
          , m = n.n(f);
        function g(e) {
            var t = e.theme
              , n = e.className
              , a = e.children
              , i = o()(e, ["theme", "className", "children"]);
            return c.a.createElement("div", r()({}, i, {
                className: d()(t.container, n)
            }), c.a.createElement("div", {
                className: t.toast
            }, a))
        }
        g.propTypes = {
            theme: u.a.shape({
                container: u.a.string,
                toast: u.a.string
            })
        };
        t.a = Object(h.a)("cui-toast", m.a)(g)
    },
    ii9O: function(e, t, n) {
        "use strict";
        n.d(t, "b", function() {
            return U
        });
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i)
          , s = n("4d7F")
          , c = n.n(s)
          , l = n("P2sY")
          , u = n.n(l)
          , p = n("EJiy")
          , d = n.n(p)
          , h = n("MpJ2")
          , f = n("KoDT")
          , m = n("h3qu")
          , g = n("mj+i")
          , _ = n("jtE3")
          , v = n("fkZF")
          , S = n("nx6v")
          , y = n("uf4C")
          , A = n("Fcpp")
          , E = n("xFnu")
          , C = n("DzJC")
          , b = n.n(C)
          , I = Object(f.b)(window.navigator.userAgent)
          , T = ["/goods.html", "/subject.html", "/subjects.html", "/spike.html", "/order.html", "/order_checkout.html", "/orders.html", "/personal.html", "chat_detail.html", "chat_detail_logistics", "commercial_bargain_list.html", "mkt_bargain_list.html", "coupons.html", "mall_page.html", "/comm_brand_page.html", "group7.html", "/index.html"]
          , w = y.a.getInstance()
          , N = {}
          , k = 300
          , R = Object(g.e)(window.location.search);
        function P(e) {
            A.a.trackingRecord({
                op: "real_error",
                page: e.message + " " + o()(e.stack),
                page_url: location.href
            })
        }
        N = window.Navigation = {
            GroupUrl: I.isNativePlatform || ["app.yangkeduo.com", "panduoduo.yangkeduo.com"].indexOf(location.hostname) >= 0 ? "group7.html" : "group8.html",
            GoodsUrl: "goods2.html",
            nextPageQuery: {},
            setNextPageQuery: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1];
                if (e && "object" === (void 0 === e ? "undefined" : d()(e)))
                    for (var n in e)
                        if (e.hasOwnProperty(n)) {
                            var a = e[n];
                            "page_el_sn" === n ? window.Navigation.nextPageQuery.refer_page_el_sn = a : window.Navigation.nextPageQuery[n] = a
                        }
                t && "function" == typeof t && t()
            },
            getNextPageQuery: function() {
                return window.Navigation.nextPageQuery
            },
            home: function(e) {
                I.statisfy && I.statisfy("1.2.2", "2.0.8", "greaterThan") || I.isTinyNativePlatform ? Object(h.i)("JSNavigation", "selectTab", {
                    tab_index: 0
                }) : this.reset("index.html", e)
            },
            haitao: function(e) {
                this.forward("haitao.html", e)
            },
            reset: function(e, t) {
                var n = this;
                if (I.isNativePlatform || I.isTinyNativePlatform)
                    Object(h.i)("JSNavigation", "reset", {
                        url: Object(g.g)(e)
                    }).then(function() {
                        n.reload(e, t)
                    }, function() {
                        n.reload(e, t)
                    });
                else {
                    var a = e || "";
                    a.indexOf("/index.html") >= 0 ? a = e.replace("/index.html", "/") : a.indexOf("index.html") >= 0 && (a = e.replace("index.html", "/")),
                    n.forward(a, t)
                }
            },
            reload: function(e, t) {
                var n = q(e = e ? w.addPageTransferParameters(e) : B(u()({}, R, window.Navigation.querySet)));
                e = n.url;
                try {
                    history.replaceState(null, "", e)
                } catch (e) {}
                if (I.isNativePlatform || I.isTinyNativePlatform) {
                    var a = !1;
                    try {
                        a = "1" === Object(g.f)(e).use_urm_navigation
                    } catch (e) {
                        a = !1
                    }
                    var r = {
                        url: e,
                        type: "web",
                        props: {
                            url: e
                        }
                    };
                    I.statisfy && I.statisfy("4.26.0", "4.40.0", "greaterThanEqual") && a && (r.type = "");
                    var i = w.getPageInfoByUrl(e);
                    if (I.isNativePlatform && i.checkNativePageVersion(I.platform, I.version)) {
                        var o = u()({}, i.getNativeQuery(I.platform), {
                            url: e
                        }, r.props);
                        return void window.Navigation.nativeAppPage("replace", i.getNativePageName(I.platform), o, t)
                    }
                    var s = w.getTransientReferPageParams(e);
                    s && (r.transient_refer_page_context = s),
                    Object(h.i)("JSNavigation", "replace", r).then(t)
                } else
                    !function() {
                        try {
                            history.replaceState(null, "", e)
                        } catch (e) {}
                        setTimeout(function() {
                            window && window.location ? window.location = e : location.href = e,
                            "function" == typeof t && t()
                        }, 0)
                    }()
            },
            back: function(e, t, n, a) {
                a = a || {},
                I.isNativePlatform || I.isTinyNativePlatform ? null == e ? Object(h.i)("JSNavigation", "back", {
                    props: a.props || {}
                }).then(t) : Object(h.i)("JSNavigation", "back", {
                    url: Object(g.g)(e),
                    props: a.props || {}
                }).then(t) : setTimeout(function() {
                    null == e || n ? history.back() : location.href = e,
                    "function" == typeof t && t()
                }, 0)
            },
            forward: function(e, t, n) {
                var a = this
                  , r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
                  , i = e
                  , o = this.prepareForwardUrl(e)
                  , s = o.launchApp
                  , l = o.url;
                e = l,
                (s ? Object(_.a)(e) : c.a.reject()).catch(function() {
                    0 === i.indexOf("//") && (i = e);
                    var o = w.getPageInfoByUrl(e);
                    if (I.isNativePlatform || I.isTinyNativePlatform) {
                        !r.componentFirst && Object(g.d)(i) || (e = Object(g.c)(e));
                        var s = Object(g.f)(e);
                        if (!("1" === s.navigation_force_use_web_bundle) && o.checkNativePageVersion(I.platform, I.version))
                            return a.forwardNativeByPageInfo(e, o, t, r);
                        var c = "1" === s.use_urm_navigation
                          , l = r.props
                          , p = r.transient_refer_page_context
                          , d = u()({
                            url: e,
                            type: "web",
                            props: u()({
                                url: e
                            }, l)
                        }, {
                            transient_refer_page_context: p
                        });
                        I.statisfy && I.statisfy("4.26.0", "4.40.0", "greaterThanEqual") && c && (d.type = ""),
                        null != n && (d.tab_index = n);
                        var f = w.getTransientReferPageParams(e);
                        f && (d.transient_refer_page_context = f),
                        Object(h.i)("JSNavigation", "forward", d).then(t)
                    } else
                        a.webForward(e, t)
                })
            },
            initWxAppNavigateWait: function(e) {
                k = e || k,
                this.throttleForwardWxAppPage = x(k)
            },
            throttleForwardWxAppPage: x(),
            webForward: function(e, t) {
                setTimeout(function() {
                    W && W(e) ? N.throttleForwardWxAppPage(e) : location.href = e,
                    "function" == typeof t && t()
                }, 0)
            },
            prepareForwardUrl: function(e) {
                return window.Navigation.querySet = u()({}, R, window.Navigation.querySet, {
                    is_back: I.isNativePlatform ? null : "1"
                }),
                I.isWeChatMiniProgram || I.isQQMiniProgram || window.Navigation.replaceURL(B(window.Navigation.querySet)),
                e = w.addPageTransferParameters(e),
                q(e = B(window.Navigation.nextPageQuery, e))
            },
            forwardNativeByPageInfo: function(e, t, n) {
                var a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
                  , r = u()({}, t.getNativeQuery(I.platform), {
                    url: e
                }, a.props);
                window.Navigation.nativeAppPage("forward", t.getNativePageName(I.platform), r, n)
            },
            uniformForward: function(e, t) {
                var n = this
                  , a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}
                  , r = e
                  , i = this.prepareForwardUrl(e)
                  , o = i.launchApp
                  , s = i.url;
                e = s,
                (o ? Object(_.a)(e) : c.a.reject()).catch(function() {
                    0 === r.indexOf("//") && (r = e);
                    var i = w.getPageInfoByUrl(e);
                    if (I.isNativePlatform || I.isTinyNativePlatform) {
                        Object(g.d)(r) || (e = Object(g.c)(e));
                        var o = a.props
                          , s = a.transient_refer_page_context
                          , c = u()({
                            url: e,
                            type: "web",
                            props: u()({
                                url: e
                            }, o)
                        }, {
                            transient_refer_page_context: s
                        });
                        if (I.statisfy && I.statisfy("4.26.0", "4.40.0", "greaterThanEqual"))
                            c.type = "";
                        else if (!("1" === Object(g.f)(e).force_use_web_bundle) && i.checkNativePageVersion(I.platform, I.version))
                            return n.forwardNativeByPageInfo(e, i, t, a);
                        null != a.tab_index && (c.tab_index = a.tab_index);
                        var l = w.getTransientReferPageParams(e);
                        l && (c.transient_refer_page_context = l),
                        Object(h.i)("JSNavigation", "forward", c).then(t)
                    } else
                        n.webForward(e, t)
                })
            },
            forwardComponentFirst: function(e, t, n, a) {
                (a = a || {}).componentFirst = !0,
                this.forward(e, t, n, a)
            },
            forwardMenuPage: function(e, t) {
                I.isNativePlatform && Object(h.i)("JSNavigation", "forward", {
                    type: "menuPage",
                    props: {
                        pages: e
                    }
                }).then(t)
            },
            forwardChatPage: function(e, t) {
                I.statisfy && I.statisfy("1.2.2", "2.0.5", "greaterThan") && Object(h.i)("JSNavigation", "forward", {
                    url: "/chat_detail.html",
                    type: "chat",
                    props: e
                }).then(t)
            },
            forwardMallPage: function(e) {
                if (I.statisfy && I.statisfy("1.3.0", "2.1.0", "greaterThan"))
                    window.Navigation.forwardAppPage("pdd_mall", {
                        mall_id: e
                    });
                else {
                    var t = u()({}, R, {
                        mall_id: e
                    });
                    for (var n in t)
                        t.hasOwnProperty(n) && n.indexOf("refer") >= 0 && delete t[n];
                    ["et", "sp", "from", "isappinstalled"].forEach(function(e) {
                        delete t[e]
                    }),
                    window.Navigation.forward(B({
                        is_back: null
                    }, "mall_page.html?" + Object(g.b)(t)))
                }
            },
            forwardAddressPage: function(e, t) {
                I.statisfy && I.statisfy("1.3.1", "2.1.4", "greaterThanEqual") ? window.Navigation.forwardAppPage("address", {
                    select: e.select || 0,
                    sale_provinces: e.saleRegions || [],
                    allow_shipping_provinces: e.allowShippingRegions || [],
                    address_id: e.addressID || "",
                    complete: t
                }) : window.Navigation.forward("addresses.html?" + Object(g.b)(R, {
                    sel_address_id: e.addressID,
                    allowed_regions: e.saleRegions,
                    allow_shipping_provinces: e.allowShippingRegions
                }))
            },
            forwardSubjectsPage: function(e, t) {
                I.statisfy && I.statisfy("3.15.0", "3.15.0", "greaterThanEqual") ? I.platform === m.a.PddIOS ? window.Navigation.forward("subjects.html?" + Object(g.b)(e)) : window.Navigation.forwardAppPage("pdd_subjects", e) : window.Navigation.forward("subjects.html?" + Object(g.b)(e))
            },
            forwardAppPage: function(e, t, n) {
                window.Navigation.nativeAppPage("forward", e, t, n)
            },
            maskAppPage: function(e, t) {
                Object(h.i)("JSNavigation", "mask", {
                    type: e,
                    props: t
                })
            },
            replaceURL: function(e, t) {
                var n = function() {
                    try {
                        history.replaceState(null, "", e),
                        R = Object(g.f)(e)
                    } catch (e) {}
                    "function" == typeof t && t()
                };
                I.statisfy && I.statisfy("1.2.5", "2.1.0", "greaterThan") ? Object(h.i)("WebScene", "replaceURL", {
                    url: e
                }).then(function() {
                    window.Navigation.CurrentWebUrl = e,
                    "function" == typeof t && t()
                }, n) : n()
            },
            querySet: null,
            replaceQuery: function(e, t) {
                window.Navigation.querySet = u()({}, window.Navigation.querySet, e),
                "function" == typeof t && t()
            },
            nativeAppPage: function(e, t, n, a) {
                "reload" === (e = e || "forward") && (e = "replace"),
                "backAndReload" === e && (e = "back");
                var r = {
                    type: t,
                    props: n,
                    transient_refer_page_context: w.getTransientReferPageParams(n)
                };
                n.url && (r.url = n.url),
                Object(h.i)("JSNavigation", e, r).then(a)
            },
            blackFriday: function(e, t, n) {
                this[e] || (e = "forward"),
                t = t || {};
                var a = "/black_friday.html?" + Object(g.b)(t);
                this[e](a)
            },
            orderPage: function(e, t, n) {
                this[e] || (e = "forward"),
                t = t || {};
                var a = "/order.html?" + Object(g.b)(t)
                  , r = R.last_host || "";
                r && location.hostname !== r && (a = "//" + r + a),
                this[e](a)
            },
            ordersPage: function(e, t, n) {
                this[e] || (e = "forward"),
                t = t || {};
                var a = "/orders.html?" + Object(g.b)(t);
                this[e](a)
            },
            double12: function(e, t, n) {
                this[e] || (e = "forward"),
                t = t || {};
                var a = "/double12.html?" + Object(g.b)(t);
                this[e](a)
            },
            newYear: function(e, t, n) {
                this[e] || (e = "forward"),
                t = t || {};
                var a = "/new_year.html?" + Object(g.b)(t);
                this[e](a)
            },
            orderCheckoutPage: function(e, t) {
                this[e] || (e = "forward");
                var n = "";
                (t = t || {}).user_id;
                delete t.user_id,
                I.isWeChatPlatform && ["mobile.yangkeduo.com", "m.hutaojie.com", "panduoduo.yangkeduo.com"].indexOf(location.hostname) < 0 ? (t.last_host = location.hostname,
                n = "//mobile.yangkeduo.com/order_checkout.html?" + Object(g.b)(t)) : n = "/order_checkout.html?" + Object(g.b)(t),
                this[e](n)
            },
            getGroupUrl: function(e, t) {
                location.hostname;
                return I.isWeChatPlatform && t ? "//" + S.a.WechatGroupHostname + "/" + this.GroupUrl + "?group_order_id=" + e : ""
            },
            genGroupPageUrl: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = I.isNativePlatform
                  , n = I.isWeChatPlatform
                  , a = S.a.VnsConstant || {}
                  , r = a.SpecGroupDomain
                  , i = a.GoodsEventTypeWhiteList || []
                  , o = parseInt(e.goodsEventType, 10)
                  , s = i.indexOf(o) >= 0
                  , c = e.urlParams
                  , l = e.useSpecDomain
                  , u = void 0 === l || l
                  , p = void 0;
                e.addRandomSuffix && 654 === (p = Math.floor(9e3 * Math.random()) + 1) && (p = Math.floor(653 * Math.random()) + 1);
                var d = t ? "group7.html" : "group" + (p || 8) + ".html";
                (s && (d = t ? "vns_group.html" : "vns_group" + (p || "") + ".html"),
                c && c.biz_type) && (2012 === parseInt(c.biz_type, 10) && (d = "mhf_free_group.html"));
                (c && (d = d + "?" + Object(g.b)(c)),
                n) && (!(["m.hutaojie.com", "panduoduo.yangkeduo.com"].indexOf(location.hostname) >= 0) && u && r && (d = "//" + r + "/" + d));
                return d
            },
            forwardGroupPage: function(e) {
                location.hostname;
                e = e || {};
                var t = this.GroupUrl
                  , n = t + "?" + Object(g.b)(e);
                I.isWeChatPlatform && ["m.hutaojie.com"].indexOf(location.hostname) < 0 && (n = "//m.ishangtong.com/" + t + "?" + Object(g.b)(e)),
                this.forward(n)
            }
        };
        var D = 5e3;
        function L(e) {
            return c.a.race([new c.a(function(e, t) {
                var n = void 0
                  , a = new Date;
                a.setMinutes(0, 0, 0);
                var r = a.getTime()
                  , i = void 0
                  , s = localStorage.getItem("wxaPageMap");
                if (s && (i = JSON.parse(s)) && (n = i[r]),
                n)
                    e(n);
                else {
                    var c = "https://xcxcdn.yangkeduo.com/mini_program/sdk/v2/pddminiprogram.js?" + Object(v.a)();
                    Object(E.a)(c, {
                        async: !0,
                        crossOrigin: "anonymous"
                    }).then(function() {
                        n = window.pddMiniProgram.routeConfig;
                        var t = {};
                        t[r] = n,
                        localStorage.setItem("wxaPageMap", o()(t)),
                        e(n)
                    }).catch(function(e) {
                        t(e)
                    })
                }
            }
            ), function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : D;
                return new c.a(function(t, n) {
                    setTimeout(function() {
                        n(new Error("timeout after " + e + "ms"))
                    }, e)
                }
                )
            }(e)]).catch(function(e) {
                P(e)
            })
        }
        var O = void 0;
        function M(e, t) {
            if (e)
                try {
                    var n = r()(e).find(function(e) {
                        return new RegExp(e).test(t)
                    });
                    if (!n)
                        return {};
                    var a = e[n]
                      , i = a.path
                      , o = a.params
                      , s = a.query
                      , c = t.split("#")[0].split("?")[1];
                    if (c) {
                        if (o) {
                            var l = Object(g.e)(c)
                              , u = {};
                            r()(l).forEach(function(e) {
                                e in o ? u[o[e]] = l[e] : u[e] = l[e]
                            }),
                            i = i + "?" + Object(g.b)(u)
                        } else
                            i = i + "?" + c;
                        s && (i = i + "&" + s)
                    } else
                        s && (i = i + "?" + s);
                    return {
                        routeType: a.routeType || "navigateTo",
                        miniProgramUrl: i
                    }
                } catch (e) {
                    P(e)
                }
            return T.some(function(e) {
                return -1 !== t.indexOf(e)
            }) ? {
                routeType: "navigateTo",
                miniProgramUrl: "/pages/web_bridge/web_bridge?targetpage=" + t.replace("?", "&")
            } : {}
        }
        function U(e, t) {
            return L(t).then(function(t) {
                return M(t, e).miniProgramUrl
            })
        }
        function W(e) {
            var t = !1;
            if (!e || "string" != typeof e || !I.isWeChatMiniProgram && !I.isQQMiniProgram || !window.wx || !window.wx.miniProgram)
                return !1;
            if (O)
                try {
                    return r()(O).some(function(t) {
                        return new RegExp(t).test(e)
                    })
                } catch (e) {
                    P(e)
                }
            return T.forEach(function(n) {
                -1 !== e.indexOf(n) && (t = !0)
            }),
            t
        }
        function x() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : k;
            return b()(G, e, {
                trailing: !1
            })
        }
        function G(e, t) {
            var n = M(O, e)
              , a = window.wx.miniProgram[n.routeType];
            a && a({
                url: n.miniProgramUrl,
                success: t
            })
        }
        function B(e, t) {
            return t = Object(g.a)(e, Object(g.g)(t || location.href))
        }
        function Q(e) {
            return Object(g.c)(e).split("?")[0]
        }
        function V(e) {
            return window.__NAVIGATION_MAP__[e] ? window.__NAVIGATION_MAP__[e] : window.__NAVIGATION_MAP__[e.slice(1)]
        }
        function q(e) {
            var t = Q(e)
              , n = function(e) {
                if (window.__NAVIGATION_MAP__ && I.isWeChatPlatform) {
                    for (var t = Q(e), n = {}, a = t, r = null; void 0 !== V(a); ) {
                        if (void 0 !== n[a]) {
                            console.error("circular navigation route " + t);
                            break
                        }
                        var i = V(a);
                        if ("APP" === i.toUpperCase())
                            return {
                                finalPathName: a,
                                finalUrlQuery: r,
                                launchApp: !0
                            };
                        -1 !== i.indexOf("?") && (r = u()({}, r, Object(g.f)(i))),
                        a = n[a] = Q(i)
                    }
                    return {
                        finalPathName: a,
                        finalUrlQuery: r,
                        launchApp: !1
                    }
                }
                return {
                    finalPathName: null,
                    finalUrlQuery: null,
                    launchApp: !1
                }
            }(e);
            if (n.finalPathName && n.finalPathName !== t) {
                var a = new RegExp("(.*)" + t);
                e = e.replace(a, "$1" + n.finalPathName),
                n.finalUrlQuery && (e = Object(g.a)(n.finalUrlQuery, e))
            }
            return {
                url: e,
                launchApp: n.launchApp
            }
        }
        (I.isWeChatMiniProgram || I.isQQMiniProgram) && L().then(function(e) {
            O = e
        }),
        t.a = N
    },
    jtE3: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return E
        }),
        n.d(t, "b", function() {
            return w
        });
        var a = n("gDS+")
          , r = n.n(a)
          , i = n("4d7F")
          , o = n.n(i)
          , s = n("KoDT")
          , c = n("h3qu")
          , l = n("mj+i")
          , u = n("fkZF")
          , p = "com.xunmeng.pinduoduo"
          , d = "pinduoduo:"
          , h = "3.13.0"
          , f = "wx77d53b84434b9d9a"
          , m = 2e3
          , g = 2500
          , _ = "微信sdk还没有初始化"
          , v = "唤起App失败"
          , S = {
            openDirectly: 1,
            openByTag: 2,
            openByIframe: 3
        }
          , y = Object(s.b)(window.navigator.userAgent)
          , A = void 0;
        function E(e, t) {
            if (y.isNativePlatform || y.isWeChatMiniProgram) {
                return o.a.reject(new Error("Native环境,node环境,微信小程序环境无法唤起"))
            }
            var n = d + "//" + p;
            return e = Object(l.c)(e),
            y.isWeChatPlatform ? window.wx ? new o.a(function(t) {
                window.wx.ready(function() {
                    t(y.isIOSWeChatPlatform ? N("" + n + e) : w().then(function(t) {
                        var n = t.installed
                          , a = t.version;
                        if (n && Object(c.c)(a, h) > 0)
                            return N(e.slice(1));
                        throw new Error(v + "，安装状态：" + r()({
                            installed: n,
                            version: a
                        }))
                    }))
                })
            }
            ) : o.a.reject(new Error(_)) : function(e, t) {
                var n = void 0
                  , a = void 0;
                void 0 !== document.hidden ? (n = "hidden",
                a = "visibilitychange") : void 0 !== document.webkitHidden && (n = "webkitHidden",
                a = "webkitvisibilitychange");
                var r = Date.now()
                  , i = function() {
                    return new o.a(function(e, t) {
                        function i(r) {
                            if (document.removeEventListener(a, i),
                            clearTimeout(A),
                            document[n] || r.hidden || "hidden" === document.visibilityState)
                                return e();
                            t(new Error(v))
                        }
                        document.addEventListener(a, i, !1),
                        A = setTimeout(function() {
                            return document.removeEventListener(a, i),
                            document[n] || "hidden" === document.visibilityState ? e() : Date.now() - r > g ? e() : void t(new Error(v))
                        }, m)
                    }
                    )
                };
                if (t) {
                    switch (t) {
                    case S.openByIframe:
                        b(e);
                        break;
                    case S.openByTag:
                        T(e);
                        break;
                    case S.openDirectly:
                        C(e)
                    }
                    return i()
                }
                var s = navigator.userAgent.toLowerCase()
                  , l = {
                    isIOS: y.system === c.b.IOS,
                    isAndroid: /android|adr/.test(s) && !/windows phone/.test(s),
                    isChrome: /(?:chrome|crios)\/([\d\.]+)/.test(s),
                    isQQ: /qq\/|mqqbrowser\/[\d\.]+/.test(s)
                };
                l.isOriginalChrome = l.isAndroid && l.isChrome,
                l.isIOS || l.isQQ ? T(e) : l.isOriginalChrome ? C(e) : b(e);
                return i()
            }("" + n + e, t)
        }
        function C(e) {
            window.location.href = e
        }
        function b(e) {
            var t = document.createElement("iframe");
            t.src = e,
            t.style.display = "none",
            document.body.appendChild(t),
            setTimeout(function() {
                document.body.removeChild(t)
            }, 200)
        }
        var I = "pdd-launch-node-" + Object(u.a)();
        function T(e) {
            var t = document.getElementById(I);
            t || ((t = document.createElement("a")).id = I,
            t.style.display = "none",
            document.body.appendChild(t)),
            t.href = e,
            t.click()
        }
        function w() {
            /*return y.isAndroidWeChatPlatform ? window.wx ? new o.a(function(e, t) {
                window.wx.ready(function() {
                    if (!window.WeixinJSBridge || !window.WeixinJSBridge.invoke)
                        return t(new Error(_));
                    window.WeixinJSBridge.invoke("getInstallState", {
                        packageName: p,
                        packageUrl: "pinduoduo://"
                    }, function(n) {
                        var a = n.err_msg
                          , r = void 0 === a ? "" : a
                          , i = n.versionName
                          , o = void 0 === i ? "" : i;
                        return /get_install_state:yes/.test(r) ? e({
                            installed: !0,
                            version: o
                        }) : /get_install_state:no/.test(r) ? e({
                            installed: !1,
                            version: o
                        }) : void t(new Error(r))
                    })
                })
            }
            ) : o.a.reject(_) : o.a.reject(new Error("不支持iOS"))*/
        }
        function N(e) {
            var t = "from=wx_webview&forward_url=" + encodeURIComponent(e);
            return window.wx && window.wx.invoke ? new o.a(function(n, a) {
                window.wx.invoke("launchApplication", {
                    appID: f,
                    extInfo: t,
                    messageExt: e
                }, function(e) {
                    return "launchApplication:ok" === e.err_msg ? n() : a(new Error(v))
                })
            }
            ) : o.a.reject(_)
        }
    },
    m3Hr: function(e, t, n) {
        "use strict";
        var a = n("QbLZ")
          , r = n.n(a)
          , i = n("jo6Y")
          , o = n.n(i)
          , s = n("Yz+Y")
          , c = n.n(s)
          , l = n("iCc5")
          , u = n.n(l)
          , p = n("V7oC")
          , d = n.n(p)
          , h = n("FYw3")
          , f = n.n(h)
          , m = n("mRg0")
          , g = n.n(m)
          , _ = n("q1tI")
          , v = n.n(_)
          , S = n("17x9")
          , y = n.n(S)
          , A = "pdd-lazy-image"
          , E = {
            thresholds: "100px"
        }
          , C = n("Fcpp")
          , b = n("mj+i")
          , I = n("0P1e")
          , T = ["118.25.117.206", "118.25.118.225"];
        function w(e, t) {
            return T.indexOf(t) > -1 ? e : function(e, t) {
                var n = e ? Object(b.e)(e) : {};
                return "?" + Object(b.b)(r()({}, n, t))
            }(e, {
                host: t
            })
        }
        function N() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
              , t = document.createElement("a");
            return t.href = e,
            t.protocol = "http:",
            t.search = w(t.search, t.host),
            t.host = function(e) {
                var t = T.filter(function(t) {
                    return t !== e
                });
                return t[Math.floor(Math.random() * t.length)]
            }(t.host),
            t.href
        }
        function k(e) {
            return parseInt(e.dataset.retryCount, 10) || 0
        }
        function R(e) {
            var t = e.src;
            !function(e) {
                var t = e.errorMsg
                  , n = e.payload
                  , a = {
                    op: "real_error",
                    page_url: location.href,
                    error_msg: t,
                    payload: n
                };
                Object(I.a)().then(function(e) {
                    a.network = e,
                    C.a.trackingRecord(a)
                })
            }({
                errorMsg: function(e) {
                    var t = k(e);
                    return t ? "lazy_image_error_retry_" + t : "lazy_image_error"
                }(e),
                payload: {
                    src: t
                }
            })
        }
        n("Wr5T");
        var P = "data-was-processed";
        var D = function() {
            function e() {
                var t = this
                  , a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e);
                var i = n("HToz");
                this._lazyLoad = new i(r()({}, E, {
                    container: a.container,
                    thresholds: a.thresholds || E.thresholds,
                    callback_error: function(e) {
                        R(e),
                        t._retry(e)
                    }
                }),[])
            }
            return d()(e, [{
                key: "start",
                value: function(e) {
                    var t = e.el
                      , n = e.src;
                    this._start({
                        el: t,
                        src: n,
                        retryCount: 0
                    })
                }
            }, {
                key: "destroy",
                value: function() {
                    this._lazyLoad && this._lazyLoad.destroy()
                }
            }, {
                key: "_start",
                value: function(e) {
                    var t = e.el
                      , n = e.src
                      , a = e.retryCount;
                    !function(e) {
                        e.classList.remove("error"),
                        e.removeAttribute(P)
                    }(t),
                    t.dataset.src = n,
                    t.dataset.retryCount = a,
                    this._lazyLoad && this._lazyLoad.update([t])
                }
            }, {
                key: "_retry",
                value: function(e) {
                    var t = this
                      , n = k(e);
                    n >= 3 || setTimeout(function() {
                        t._start({
                            el: e,
                            src: N(e.src),
                            retryCount: n + 1
                        })
                    }, 400 * n)
                }
            }]),
            e
        }()
          , L = v.a.createContext();
        var O = function(e) {
            function t() {
                var e, n, a, r;
                u()(this, t);
                for (var i = arguments.length, o = Array(i), s = 0; s < i; s++)
                    o[s] = arguments[s];
                return n = a = f()(this, (e = t.__proto__ || c()(t)).call.apply(e, [this].concat(o))),
                a._myRef = v.a.createRef(),
                a.state = {
                    lazyLoader: null
                },
                r = n,
                f()(a, r)
            }
            return g()(t, e),
            d()(t, [{
                key: "componentDidMount",
                value: function() {
                    this.setState({
                        lazyLoader: new D({
                            container: this._myRef.current,
                            thresholds: this.props.thresholds
                        })
                    })
                }
            }, {
                key: "componentWillUnmount",
                value: function() {
                    this.state.lazyLoader.destroy()
                }
            }, {
                key: "render",
                value: function() {
                    return v.a.createElement(L.Provider, {
                        value: this.state.lazyLoader
                    }, v.a.createElement("div", r()({
                        ref: this._myRef
                    }, this.props)))
                }
            }]),
            t
        }(_.PureComponent);
        O.propTypes = {
            thresholds: y.a.string
        },
        O.defaultProps = {
            thresholds: "300px"
        };
        var M, U, W = void 0;
        n("yT0K");
        n.d(t, "a", function() {
            return x
        });
        var x = (U = M = function(e) {
            function t() {
                var e, n, a, r;
                u()(this, t);
                for (var i = arguments.length, o = Array(i), s = 0; s < i; s++)
                    o[s] = arguments[s];
                return n = a = f()(this, (e = t.__proto__ || c()(t)).call.apply(e, [this].concat(o))),
                a.myRef = v.a.createRef(),
                r = n,
                f()(a, r)
            }
            return g()(t, e),
            d()(t, [{
                key: "componentDidMount",
                value: function() {
                    this._startLazyLoad()
                }
            }, {
                key: "componentDidUpdate",
                value: function() {
                    this._startLazyLoad()
                }
            }, {
                key: "_startLazyLoad",
                value: function() {
                    var e = this.props.src;
                    this._lastSrc !== e && this.lazyLoader && (this.lazyLoader.start({
                        el: this.myRef.current,
                        src: e
                    }),
                    this._lastSrc = e)
                }
            }, {
                key: "render",
                value: function() {
                    var e = this.props
                      , t = (e.src,
                    e.className)
                      , n = void 0 === t ? "" : t
                      , a = o()(e, ["src", "className"]);
                    return v.a.createElement("img", r()({
                        ref: this.myRef
                    }, a, {
                        className: A + " " + n
                    }))
                }
            }, {
                key: "lazyLoader",
                get: function() {
                    return function(e) {
                        return void 0 !== e
                    }(this.context) ? this.context : (W || (W = new D),
                    W)
                }
            }]),
            t
        }(v.a.Component),
        M.contextType = L,
        U);
        x.propTypes = {
            src: y.a.string.isRequired
        }
    },
    "mG/U": function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return a
        }),
        n.d(t, "b", function() {
            return r
        });
        var a = {
            AUTHENTICATION_FAILED: 40001,
            API_SERVICE_BUSY: 40002,
            GRAPHICAL_CODE_FOR_PHONE_CODE: 40017,
            LOGIN_FAILED: 40020,
            ITEM_REMOVED: 41002,
            OUT_OF_STOCK: 41003,
            NOT_IN_LUCKY_TIME: 41005,
            ADDRESS_UNREACHABLE: 41006,
            UPDATE_USER_PROFILE_FORBIDDEN: 43035,
            NO_COUPON_LEFT: 44010,
            COUPON_TAKEN: 44011,
            COUPON_TAKE_FAILED: 44012,
            COUPON_TAKEN_OUT: 44026,
            PERSONAL_INFO_NO_ID: 45007,
            ORDER_PAYED: 45008,
            NEED_VERFICATION: 45054,
            GROUP_INVALID: 46001,
            GROUP_FAILED: 42003,
            OVER_BUY_LIMIT: 42004,
            GROUP_OVERFLOW: 42005,
            GROUP_AUTO_OPEN_FAILED: 42006,
            GROUP_AUTO_OPEN_SUCCESS: 42007,
            ID_CARD_EMPTY: 43004,
            NO_NAME_ID_BEFORE: 43006,
            ID_CARD_FAKE: 43008,
            ID_CARD_FAIL_TOO_MUCH: 43009,
            INSUFFICIENT_COUPON: 44047,
            AVAILABLE_COUPONS_PER_UNIT: 44201,
            NO_SUCH_ORDER: 45001,
            PREPAY_BUSY: 45009,
            ORDER_PAYING: 45010,
            PAYMENT_DISABLED: 45210,
            SPIKE_COMING: 45034,
            ORDER_PAY_RISK: 45206,
            ORDER_PAY_VERIFICATION_INVALID: 45207,
            ORDER_ALREADY_URGED: 47030,
            ORDER_URGE_ERROR: 47031,
            NATIVE_NORMAL_ERROR: 6e4,
            NATIVE_PARAMS_ERROR: 60003,
            NATIVE_USER_REFUSE: 60005,
            NATIVE_USER_CANCEL: 60006,
            NATIVE_AUDIO_RECORD_FAILED: 60200,
            NATIVE_AUDIO_RECORD_UNDETERMINED: 60201,
            NATIVE_AUDIO_TOO_SHORT: 60205,
            NATIVE_AUDIO_UPLOAD_FAILED: 60210,
            NATIVE_AUDIO_PLAY_FAILED: 60220,
            SUCCESSIVE_MOBILE_FEE_ONLY_ONCE: 45036,
            SUCCESSIVE_MOBILE_FEE_RISK: 45037,
            SUCCESSIVE_MOBILE_FEE_UNSIGNED: 45038,
            SUCCESSIVE_MOBILE_FEE_ONLY_WECHAT: 45039,
            OVER_BUY_VIRTUAL_GOODS_LIMIT: 45033,
            AVAILABLE_ACTIVITY_CHANGED: 45516,
            GROUP_COMPLETED: 42001,
            INVALID_ADDRESS: 43002,
            COUPON_DAILY_LIMIT: 44037,
            COUPON_BATCH_LIMIT: 44038,
            COUPON_TOKEN_INVALID: 44041,
            COUPON_TOKEN_EXPIRED: 44042,
            COUPON_PUSH_NOT_IN: 44043,
            COUPON_ACTIVITY_ABSENT: 44044,
            MULTIPLY_DISCOUNT_PAUSE: 44064,
            MULTIPLY_DISCOUNT_END: 44066,
            COUPON_MAX_NUM_REACHED: 44200,
            HISTORY_GROUP_OPEN_FAILED: 46014,
            GOODS_NOT_EXIST: 49001,
            RISK_CONTROL: 54001,
            RISK_CONTROL_FORBIDDEN: 54003,
            NATIVE_PAYMENT_CANCEL: 60006,
            WITHOUT_WE_CHAT_CLIENT: 60100,
            QQ_PAY_FAILED: 60120,
            ORDER_LIMITED_SALES_END: 152004,
            ORDER_LIMITED_SALES_OUT: 152006,
            PAY_LIMITED_SALES_END: 47102,
            PAY_LIMITED_SALES_OUT: 47003,
            SERVER_BUSY: 4000004,
            ORDER_SPIKE_MSG_ERROR: 4000006,
            WX_DIRECT_PAY_WX_BALANCE_ERROR: 400001,
            WX_DIRECT_PAY_CARD_BALANCE_ERROR: 400002,
            WX_DIRECT_PAY_TELEPHONE_ERROR: 400003,
            WX_DIRECT_PAY_CARD_INVALID_ERROR: 400004,
            WX_DIRECT_PAY_REFUSED_ERROR: 400005,
            WX_DIRECT_PAY_UNKNOWN_ERROR: 400099,
            ACT_GROUP_NOT_EXISTS: 530001,
            ACT_GROUP_FAILED: 530002,
            ACT_GROUP_SUCCESS: 530003,
            ACT_RECORD_NOT_EXISTS: 530004,
            PAY_CHANNEL_NOT_SUPPORT: 530005,
            ACT_RECORD_PAID: 530006,
            ACT_RECORD_REFUND: 530007,
            ASSIST_FOR_ONE_DAILY_LIMIT: 530011,
            ASSIST_FOR_ONE_LIMIT: 530012,
            "1101_MSG": "服务器繁忙，请稍后重试",
            "30400_MSG": "没有安装QQ客户端",
            "40000_MSG": "错误的请求地址或方法",
            "40001_MSG": "登录已过期，请重新登录",
            "40002_MSG": "服务器忙碌中，请稍等",
            "40003_MSG": "错误的请求参数",
            "40004_MSG": "微信登录失败",
            "40005_MSG": "请求还在处理中",
            "40006_MSG": "手机登录验证码错误",
            "40015_MSG": "验证码重复请求",
            "40016_MSG": "验证码超出当天限制",
            "40017_MSG": "今日可发送次数已达上限",
            "40018_MSG": "验证码填写错误",
            "40019_MSG": "验证码填写超时",
            "40020_MSG": "登录失败",
            "40031_MSG": "微信登录失败!",
            "40032_MSG": "QQ登录失败!",
            "40033_MSG": "登录重试失败，请稍后再试",
            "40100_MSG": "暂未开通该开放平台",
            "41001_MSG": "商品不存在",
            "41002_MSG": "商品已下架",
            "41003_MSG": "商品已售罄",
            "41004_MSG": "商品不在同一商店",
            "41005_MSG": "该商品当前不在抽奖活动时间",
            "41006_MSG": "商品不在可售区域",
            "41101_MSG": "抽奖活动暂不支持单独购买",
            "41102_MSG": "卡券可使用的时间已过期，请选购其他商品",
            "42001_MSG": "拼单已满",
            "42002_MSG": "该拼单不存在",
            "42003_MSG": "拼单已过期",
            "42004_MSG": "您购买此商品次数达到上限，去看看其他商品吧~",
            "42005_MSG": "该商品开团数已达上限",
            "42006_MSG": "拼单已满",
            "42007_MSG": "此拼单已满，正在发起新拼单...",
            "42501_MSG": "订单已成团，暂不支持修改收货地址，请与商家客服联系",
            "42502_MSG": "该订单已拼单成功，请刷新页面",
            "43001_MSG": "用户不存在",
            "43002_MSG": "地址错误",
            "43004_MSG": "身份证号不存在",
            "43005_MSG": "姓名和身份证号不一致",
            "43006_MSG": "对不起，您无法获取或更新身份证号",
            "43007_MSG": "对不起，您已用完当前最大验证次数，请24小时后再试",
            "43008_MSG": "姓名和身份证不匹配，请重新认证",
            "43009_MSG": "您今日认证过于频繁，请明天再试",
            "43010_MSG": "该地址已存在",
            "43011_MSG": "该地址无法导入",
            "43013_MSG": "一小时内不能重复提交",
            "43015_MSG": "只允许微信用户够买",
            "43016_MSG": "创建地址失败",
            "43017_MSG": "最多只能添加100个收货地址哦~",
            "43035_MSG": "系统维护中，暂时无法修改",
            "43098_MSG": "您在店铺没有拼单成功记录，请勿发红包！拼多多不支持通过发红包购买商品！",
            "43099_MSG": "该商品仅限新用户购买一件哦~",
            "44001_MSG": "优惠券不存在",
            "44002_MSG": "优惠券已使用",
            "44003_MSG": "优惠券没有达到最小使用金额",
            "44004_MSG": "优惠券已过期",
            "44005_MSG": "优惠券不属于用户",
            "44006_MSG": "优惠券已废弃",
            "44007_MSG": "优惠券暂未到使用时间",
            "44008_MSG": "优惠券不能在该分类使用",
            "44010_MSG": "优惠券已经抢完了，下次早点来哦",
            "44011_MSG": "您已经领过该优惠券",
            "44012_MSG": "优惠券领取失败",
            "44015_MSG": "不是团长不能使用团长免单优惠券",
            "44016_MSG": "优惠券批次不存在",
            "44020_MSG": "正在处理中，请稍后再试！",
            "44026_MSG": "该券太火爆，全部已被领完",
            "44027_MSG": "活动已结束！",
            "44033_MSG": "优惠券使用失败",
            "44035_MSG": "批次类型错误",
            "44036_MSG": "团免券已被领完",
            "44037_MSG": "用户已达团免券日领取上限",
            "44038_MSG": "您已领取该券",
            "44039_MSG": "未找到符合条件的团免券批次",
            "44041_MSG": "领取失败",
            "44042_MSG": "领取链接已失效，下次早点哦",
            "44043_MSG": "不符合领取条件哦",
            "44044_MSG": "该优惠券活动不存在",
            "44045_MSG": "不在活动时间",
            "44046_MSG": "只有无订单的新用户可领取哦",
            "44047_MSG": "红包券数量不够",
            "44061_MSG": "多件优惠活动结束",
            "44063_MSG": "多件优惠已经享受过了",
            "44064_MSG": "多件优惠活动暂未开始",
            "44065_MSG": "多件优惠活动暂未开始",
            "44066_MSG": "多件优惠活动结束",
            "44067_MSG": "商家券和多件优惠活动不能同时使用",
            "44072_MSG": "分享码已过期",
            "44073_MSG": "免拼卡不足",
            "44076_MSG": "不符合免拼卡的使用条件",
            "44090_MSG": "商品活动未开始",
            "44091_MSG": "商品活动已结束",
            "44092_MSG": "商品活动不存在",
            "44093_MSG": "活动商品已售罄",
            "44095_MSG": "商品活动已结束",
            "44096_MSG": "商品活动不存在",
            "44097_MSG": "您购买的该活动商品数量已达上限",
            "44098_MSG": "商品订单已创建",
            "44099_MSG": "商品活动有误",
            "44100_MSG": "您未获取抢购资格，不可购买该商品",
            "44200_MSG": "已达红包使用数量上限",
            "44201_MSG": "每满{0}元可用{1}个红包",
            "45001_MSG": "订单不存在",
            "45002_MSG": "订单不属于该用户",
            "45003_MSG": "订单不能取消",
            "45004_MSG": "订单商品不一致",
            "45005_MSG": "订单已经收货",
            "45006_MSG": "订单还未发货",
            "45007_MSG": "海淘订单没有提交身份证",
            "45008_MSG": "订单已支付",
            "45009_MSG": "支付繁忙，请重试",
            "45010_MSG": "订单正在支付中",
            "45012_MSG": "手机充值号码为空",
            "45013_MSG": "手机充值号码不支持",
            "45014_MSG": "手机充值商品不存在",
            "45015_MSG": "确认收货失败",
            "45023_MSG": "正在处理您的退款/售后申诉，无法主动确认收货",
            "45026_MSG": "超过购买商品限制",
            "45030_MSG": "订单正在处理中，请刷新页面",
            "45031_MSG": "单次购买金额不得高于9.5万元",
            "45033_MSG": "超过每个手机号码购买次数限制",
            "45034_MSG": "抱歉，秒杀尚未开始，请稍候",
            "45035_MSG": "该商品为App新人专享秒杀，非首次下载App24小时内的用户无法发起拼单",
            "45036_MSG": "每名用户只能购买一次哦",
            "45037_MSG": "你的当前登录帐号有些风险哦，建议先直接去充值吧",
            "45038_MSG": "包月套餐订单购买免密校验失败",
            "45039_MSG": "包月套餐功能升级中，当前只支持微信帐号登录的用户哦",
            "45040_MSG": "限购商品暂时无法购买哦～",
            "45041_MSG": "本次活动期间已抢到过一张神券，不能再抢了~",
            "45042_MSG": "系统繁忙，请稍后再试！",
            "45043_MSG": "该类型商品本次活动期间您已抢过，不能再抢了~",
            "45044_MSG": "您好，该商品仅可购买一次哦~",
            "45045_MSG": "该商品仅能在拼多多App中购买！",
            "45046_MSG": "该商品仅允许微信登录用户购买！",
            "45047_MSG": "超过该商品每次购买件数限制",
            "45050_MSG": "您已经在本场下过单了，去看看其他商品吧~",
            "45051_MSG": "已购买过此类优惠商品，看看其他商品吧",
            "45052_MSG": "您最近购买此商品次数达到上限，去看看其他商品吧~",
            "45053_MSG": "系统繁忙，请稍后再试！",
            "45054_MSG": "需验证码校验！",
            "45055_MSG": "系统繁忙，请稍后再试！",
            "45104_MSG": "不是定金类型订单",
            "45105_MSG": "订单已取消",
            "45106_MSG": "订单已确认",
            "45107_MSG": "定金未成团",
            "45110_MSG": "未到尾款支付时间",
            "45111_MSG": "超过尾款支付时间",
            "45112_MSG": "未到定金支付时间",
            "45113_MSG": "超过定金支付时间",
            "45206_MSG": "创建订单存在风险",
            "45207_MSG": "创建订单验证码非法",
            "45208_MSG": "价格有变动，请返回上一页查看",
            "45209_MSG": "请更换支付方式，花呗分期暂不可用",
            "45210_MSG": "系统繁忙，请稍后再试！",
            "45301_MSG": "店铺补差价金额达到上限！",
            "45320_MSG": "未获取活动资格！",
            "45321_MSG": "该活动必须是微信APP用户参加！",
            "45322_MSG": "该活动同一用户不可重复参加！",
            "45323_MSG": "该活动同一设备不可重复参加！",
            "45324_MSG": "该活动用户微信置信度较低！",
            "45325_MSG": "非APP新用户",
            "45326_MSG": "系统繁忙，请稍后再试",
            "45327_MSG": "账户存在风险，无法下单",
            "45402_MSG": "该商品秒杀活动已结束",
            "45403_MSG": "该商品免单活动已结束",
            "45404_MSG": "该商品买二送一活动已结束",
            "45405_MSG": "该商品秒杀活动已结束",
            "45406_MSG": "该活动已结束",
            "45407_MSG": "该活动已结束",
            "45412_MSG": "该商品多件优惠活动已结束",
            "45413_MSG": "该商品限时免单活动已结",
            "45416_MSG": "该商品优惠活动已结束",
            "45417_MSG": "该活动已结束",
            "45418_MSG": "该优惠商品已被抢空",
            "45420_MSG": "该活动已结束",
            "45422_MSG": "该活动已结束",
            "45423_MSG": "该活动已结束",
            "45424_MSG": "该包月活动已结束",
            "45425_MSG": "您向商家补的差价已经超过上限",
            "45428_MSG": "该商品属于活动商品，无法正常购买",
            "45429_MSG": "该地区暂时无货",
            "45450_MSG": "此海淘商品仅支持微信支付",
            "45500_MSG": "商品信息和充值号码不匹配",
            "45501_MSG": "新地址暂不支持，请重新选择",
            "45511_MSG": "您不是专属用户，不能以特惠价开团哦~",
            "45514_MSG": "库存不足",
            "45515_MSG": "低于最低起售件数",
            "45516_MSG": "该商品有更低价的优惠活动，请刷新购买",
            "46001_MSG": "团订单不存在",
            "46002_MSG": "无法重复参团",
            "46012_MSG": "商品售罄，免拼失败，拼单到期后将退款",
            "46013_MSG": "秒杀活动结束，免拼失败，拼单到期后将退款",
            "46014_MSG": "插队拼单已满",
            "47003_MSG": "限量件数已被抢光，请重新选购",
            "47010_MSG": "折扣活动检查失败",
            "47011_MSG": "限时折扣活动已经使用",
            "47012_MSG": "限时折扣活动未开启",
            "47013_MSG": "限时折扣活动未到开始时间",
            "47014_MSG": "限时折扣活动已经结束",
            "47015_MSG": "商家券和限时折扣活动不能同时使用",
            "47030_MSG": "已经催过了，正在尽快发货",
            "47031_MSG": "催发货请求异常，请稍后重试",
            "47101_MSG": "支付失败，限时折扣活动已结束",
            "47102_MSG": "支付失败，限量折扣活动已结束，请重新购买",
            "48001_MSG": "图片格式错误",
            "48002_MSG": "图片大小超过限制",
            "49001_MSG": "商品不存在",
            "50000_MSG": "当前访问人数较多，请稍后再试",
            "50001_MSG": "今天票数已用完，明天再来吧",
            "50002_MSG": "当前有未完成的团",
            "54001_MSG": "该账户需要安全验证",
            "54003_MSG": "该账户安全验证未通过，暂时无法登录",
            "60000_MSG": "",
            "60001_MSG": "该团已经结束",
            "60002_MSG": "确认收货失败",
            "60003_MSG": "参数错误",
            "60004_MSG": "您已退款成功，无须确认收货",
            "60005_MSG": "用户拒绝",
            "60006_MSG": "用户取消",
            "60007_MSG": "确认收货失败，请稍后重试",
            "60100_MSG": "未安装微信客户端",
            "60110_MSG": "未安装微博客户端",
            "60120_MSG": "未安装手机QQ",
            "60200_MSG": "录制失败",
            "60201_MSG": "录音没有权限",
            "60205_MSG": "录音时间过短",
            "60210_MSG": "上传失败",
            "60220_MSG": "播放失败",
            "71001_MSG": "获取售后列表失败",
            "71002_MSG": "申请售后失败",
            "71003_MSG": "获取售后单详情失败",
            "71004_MSG": "售后单添加售后信息失败",
            "71005_MSG": "售后单修改失败",
            "71006_MSG": "撤销售后失败",
            "71007_MSG": "售后单用户确认发货失败",
            "71008_MSG": "售后单重新申请失败",
            "71009_MSG": "售后单申请平台介入失败",
            "71010_MSG": "钱款去向查询失败",
            "71011_MSG": "留言标记失败",
            "71012_MSG": "售后用户待处理未读数量获取失败",
            "71013_MSG": "售后未读留言数目获取失败",
            "71014_MSG": "获取付款类型失败",
            "71015_MSG": "获取售后原因失败",
            "71016_MSG": "获取我要发货列表失败",
            "71017_MSG": "获取是否使用平台优惠券失败",
            "71018_MSG": "售后单用户确认完成失败",
            "71019_MSG": "获取小额打款详情失败",
            "71020_MSG": "填写账户信息失败",
            "80001_MSG": "投票活动已结束",
            "144073_MSG": "您没有免拼卡，请返回重新下单",
            "144076_MSG": "不符合免拼卡的使用条件",
            "144078_MSG": "请求失败，请重新发起支付",
            "152001_MSG": "限量折扣活动已经使用",
            "152002_MSG": "限量折扣活动未开启",
            "152003_MSG": "限量折扣活动未到开始时间",
            "152004_MSG": "限量折扣活动已经结束",
            "152005_MSG": "商家券和限量折扣活动不能同时使用",
            "152006_MSG": "限量件数已被抢光，请重新选购",
            "152010_MSG": "已达到该商品活动期内的最多购买件数，不能再抢了～",
            "400001_MSG": "微信零钱不足，且未绑定银行卡，请绑定银行卡再试，或邀请好友代付",
            "400002_MSG": "银行卡余额不足，请绑定其他银行卡再试，或邀请好友代付",
            "400003_MSG": "银行卡预留手机号不符，请核对后再试，或邀请好友代付",
            "400004_MSG": "银行卡已失效，请核对后再试，或邀请好友代付",
            "400005_MSG": "银行拒绝交易，请核对后再试，或邀请好友代付",
            "400099_MSG": "支付未完成，请更换支付方式",
            "450130_MSG": "商品信息和充值号码不匹配",
            "450131_MSG": "该商品每个号码每月限充一次",
            "530001_MSG": "团不存在",
            "530002_MSG": "团已失效",
            "530003_MSG": "团已满",
            "530004_MSG": "助力单不存在",
            "530005_MSG": "不支持该支付方式",
            "530006_MSG": "助力单已支付",
            "530007_MSG": "助力单已退款",
            "530008_MSG": "不在活动时间",
            "530009_MSG": "您已经拿过该商品了，不要贪心哦",
            "530010_MSG": "已达到今日帮忙付款次数上限，明日再来吧",
            "530011_MSG": "已达到今日帮助该好友次数上限，明日再来吧~",
            "530012_MSG": "已经达到帮助该好友支付次数上限，赶紧去帮助其他人吧~",
            "530013_MSG": "不符合免费帮忙条件",
            "530014_MSG": "您不是拼多多App新人，不能开团哦",
            "3000001_MSG": "充值失败，请稍后重试",
            "3000002_MSG": "话费充值失败，请稍后重试",
            "3000003_MSG": "话费充值下单失败，请稍后重试",
            "4000004_MSG": "系统繁忙，请稍后再试",
            "4000005_MSG": "系统繁忙，请稍后再试",
            "4000006_MSG": "",
            "12960005_MSG": "商品不存在",
            "12960006_MSG": "活动未开始",
            "12960007_MSG": "商品已售罄",
            "12960008_MSG": "拼单人数已满",
            "12960009_MSG": "只有App新人才能参团哦",
            "12960010_MSG": "帐号信息异常",
            "12960012_MSG": "该商品一次只能购买1件哦",
            "12960014_MSG": "请使用微信登录再下单",
            "12960016_MSG": "你已经开过团了，请勿重复开团",
            "12960017_MSG": "今日开团次数已用完，明天再来吧",
            "12960018_MSG": "今日参团次数已用完，明天再来吧",
            "12960019_MSG": "该商品你今日已经参过团了",
            "20504005_MSG": "系统繁忙，请稍后再试",
            "20504101_MSG": "团订单不存在"
        }
          , r = function(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return a[e + "_MSG"] || t
        }
    },
    mKPX: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e, t = this;
                    this.props.title && (e = f.a.createElement("p", {
                        className: "title"
                    }, this.props.title));
                    var n = [];
                    return this.props.desc && this.props.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("p", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill app-bg-fill"
                    }, f.a.createElement("div", {
                        id: "confirm-app-download",
                        className: "confirm-app-update"
                    }, f.a.createElement("div", {
                        className: "detail"
                    }, e, n, f.a.createElement("div", {
                        className: "buttons"
                    }, f.a.createElement("div", {
                        className: "cancel-button",
                        onClick: function(e) {
                            t.clickCancel(e)
                        }
                    }, this.props.cancel), f.a.createElement("div", {
                        className: "confirm-button",
                        onClick: function(e) {
                            t.clickConfirm(e)
                        }
                    }, this.props.confirm)))))
                }
            }]),
            t
        }(n("+zrp").a);
        m.defaultProps = {
            desc: ["你安装的拼多多App版本过低，请更新后分享这个团"],
            confirm: "前往更新",
            cancel: "取消"
        },
        t.default = m
    },
    "mj+i": function(e, t, n) {
        "use strict";
        n.d(t, "d", function() {
            return l
        }),
        n.d(t, "b", function() {
            return u
        }),
        n.d(t, "e", function() {
            return p
        }),
        n.d(t, "c", function() {
            return d
        }),
        n.d(t, "a", function() {
            return h
        }),
        n.d(t, "f", function() {
            return f
        }),
        n.d(t, "g", function() {
            return m
        });
        var a = n("P2sY")
          , r = n.n(a)
          , i = n("sk9p")
          , o = n.n(i)
          , s = n("oF3Q")
          , c = n.n(s);
        function l(e) {
            return /^[a-z][a-z\d+.-]*:/.test(e)
        }
        function u(e) {
            return c()(e).reduce(function(e, t) {
                var n = o()(t, 2)
                  , a = n[0]
                  , r = n[1];
                return null == r ? e : e + "&" + encodeURIComponent(a) + "=" + encodeURIComponent(String(r))
            }, "").slice(1)
        }
        function p(e) {
            return (e = "?" === e[0] ? e.slice(1) : e).split("&").reduce(function(e, t) {
                if (t) {
                    var n = function(e, t) {
                        if ("" === t)
                            return [e];
                        var n = e.indexOf(t);
                        return -1 === n ? [e] : [e.slice(0, n), e.slice(n + t.length)]
                    }(t, "=")
                      , a = o()(n, 2)
                      , r = a[0]
                      , i = a[1]
                      , s = void 0 === i ? "" : i;
                    e[decodeURIComponent(r)] = decodeURIComponent(s)
                }
                return e
            }, {})
        }
        function d(e) {
            if (0 === e.indexOf("amcomponent://")) {
                var t = e.indexOf("/", "amcomponent://".length);
                return -1 === t ? "/" : e.slice(t)
            }
            return l(e) ? (e = function(e) {
                0;
                var t = document.createElement("a");
                return t.href = e,
                t
            }(e)).pathname + e.search + e.hash : "/" === e.charAt(0) ? e : "/" + e
        }
        function h(e, t) {
            var n = f(t = t || "")
              , a = u(r()({}, n, e));
            return a ? [t.split("?")[0], a].join("?") : t
        }
        function f(e) {
            return p((e.split("#")[0] || "").split("?")[1] || "")
        }
        function m(e) {
            return function(e) {
                if (0 === window.location.href.indexOf("amcomponent://"))
                    return d(e);
                var t = document.createElement("a");
                return t.href = e,
                t.href
            }(e)
        }
    },
    "n2/S": function(e, t, n) {
        "use strict";
        (function(e) {
            var a = n("P2sY")
              , r = n.n(a)
              , i = n("gDS+")
              , o = n.n(i)
              , s = n("b5fu")
              , c = n("xnWZ")
              , l = n("SJUw")
              , u = n.n(l)
              , p = n("hfGb")
              , d = n("s1mm")
              , h = n("tWR7")
              , f = n("Fcpp")
              , m = n("3OdE")
              , g = n("wylq")
              , _ = n("hQH6")
              , v = n("pTOB")
              , S = n("rvpN")
              , y = m.a.error
              , A = m.a.constant
              , E = {}
              , C = function(e, t, n, a, r, i, o, c, l) {
                var u = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {};
                if ((l = parseInt(l, 10) || 0) >= 500)
                    s.a.call(r);
                else {
                    var p = t.indexOf("?")
                      , d = "";
                    p >= 0 && (d = t.substring(p + 1),
                    t = t.substring(0, p));
                    var f = h.a.parseQuery(d)
                      , m = f.retry || 0;
                    if (m < A.APIRetryLimit) {
                        var g = 2e3 * ++m;
                        l >= 500 && (g *= 10),
                        setTimeout(function() {
                            t = t + "?" + h.a.buildQuery(f, {
                                retry: m
                            }),
                            b(e, t, n, a, r, i, o, c, null, null, u)
                        }, g)
                    } else
                        s.a.call(r)
                }
            }
              , b = function(t, n, a, i, l, m, E, b, T, w) {
                var N = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : {};
                if (window.__512_BLOCK_DISABLED || !Object(v.b)({
                    url: n
                })) {
                    try {
                        t = t.toUpperCase()
                    } catch (e) {
                        throw new Error("apiRequest method should be a string")
                    }
                    var k = "POST" === t && !c.b.isModuleVersion && !c.b.isTinyNativePlatform() && _.a.isGrey({
                        name: "no-options"
                    })
                      , R = !c.b.isModuleVersion && !c.b.isTinyNativePlatform() && _.a.isGrey({
                        name: "options"
                    })
                      , P = {
                        pdduid: s.a.getSelfUID() || parseInt(s.a.getCookieByName(A.CookieKey.UID), 10) || 0,
                        is_back: "1" === h.a.getParameter("is_back") ? "1" : null
                    };
                    k && (P.__json = 1);
                    var D = !1;
                    0 === n.indexOf("http") && (D = !0);
                    var L = n.split("?")
                      , O = "";
                    if (D)
                        O = n;
                    else {
                        var M = function(e) {
                            return !(!window.__THIRD_AREA && !Object({
                                BROWSER: !0,
                                ISAVALON: !1,
                                BUNDLE_PLATFORM: "production"
                            }).THIRD_AREA) && Object(g.a)(e)
                        }(L[0]) ? I.apiDomainV5 : I.apiDomain;
                        O = M + [L[0], (L[1] ? L[1] + "&" : "") + h.a.buildQuery(P)].join("?")
                    }
                    if (!k && R) {
                        var U = function(e, t) {
                            for (var n = 0; n < t.length; n++)
                                if (-1 !== e.indexOf(t[n])) {
                                    e = e.replace(t[n], location.host + "/proxy/api");
                                    break
                                }
                            return e
                        };
                        switch (location.hostname) {
                        case "m.hutaojie.com":
                            O = U(O, ["apiv2.hutaojie.com", "api.pinduoduo.com"]);
                            break;
                        case "panduoduo.yangkeduo.com":
                        case "mobile.yangkeduo.com":
                            O = U(O, ["apiv3.yangkeduo.com", "api.pinduoduo.com"])
                        }
                    }
                    "POST" === t && (T = !0);
                    var W = function(e) {
                        if (null == e)
                            return 0;
                        var t = e.error_code;
                        return null == t ? null : "number" == typeof t ? t : parseInt(t, 10)
                    }
                      , x = function(e, t) {
                        var n = W(e);
                        if (t && (n && (t.statusCode = n),
                        void 0 !== t.statusCode && p.a.tracking(t)),
                        null == n)
                            s.a.call(i, e);
                        else {
                            var a = !0;
                            if (c.b.isModuleVersion) {
                                var r = c.b.getAppVersion();
                                a = c.b.Current === c.b.IOS && s.a.compareVersion(r, "4.45.0") < 0 || c.b.Current === c.b.Android && s.a.compareVersion(r, "4.40.0") < 0
                            }
                            if (54001 === n && a) {
                                var o = _.a.isGrey({
                                    name: "psnl_floating_captcha"
                                })
                                  , u = document.createEvent("CustomEvent")
                                  , h = (e || {}).verify_auth_token;
                                u.initCustomEvent && u.initCustomEvent(o ? "FLOATING_CAPTCHA" : "RISK_CONTROL", !0, !0, {
                                    verifyAuthToken: h
                                }),
                                localStorage.setItem("VerifyAuthToken", h),
                                document.dispatchEvent(u)
                            }
                            null != b && b || !d.a || s.a.call(d.a, n, e),
                            s.a.call(l, n, e)
                        }
                    }
                      , G = localStorage.getItem("AccessToken") || ""
                      , B = localStorage.getItem("VerifyAuthToken");
                    if (c.b.isModuleVersion || c.b.isTinyNativePlatform()) {
                        var Q = {
                            method: t,
                            url: O,
                            headers: {
                                "Content-Type": "application/json;charset=UTF-8",
                                "p-mode": "1",
                                Referer: "file:///" + h.a.fullURL(location.href)
                            },
                            data: Object(S.a)(a) ? "" : o()(a)
                        };
                        Q.headers.AccessToken = G,
                        B && (Q.headers.VerifyAuthToken = B);
                        Date.now();
                        u.a.callNative("JSNetwork", "request", Q, function(e) {
                            var t = null;
                            try {
                                var n = decodeURIComponent(e.response);
                                "string" == typeof n && (t = JSON.parse(n))
                            } catch (e) {
                                t = {
                                    error_code: 0
                                }
                            }
                            x(t)
                        }, function(e, r) {
                            var p = e ? e.error_code : 0;
                            f.a.trackingRecord({
                                op: "real_error",
                                sub_op: "api_error_app",
                                url: t + ":" + n,
                                params: o()(a || {}),
                                page_url: location.href,
                                error_code: p
                            }),
                            c.b.isNativeLogVersion && u.a.callNative("AMLog", "log", {
                                message: n + " failed, " + o()(a)
                            }),
                            T ? s.a.call(l, e, r) : C(t, n, a, i, l, m, E, b)
                        })
                    } else {
                        var V = r()({}, N.headers);
                        k ? (a = a || {},
                        G && (a.AccessToken = G),
                        B && (a.VerifyAuthToken = B),
                        V["Content-Type"] = "text/plain;charset=UTF-8") : (V.AccessToken = G,
                        B && (V.VerifyAuthToken = B),
                        V["Content-Type"] = Object(S.a)(a) ? "application/x-www-form-urlencoded;charset=UTF-8" : "application/json;charset=UTF-8");
                        var q = {
                            method: t,
                            body: Object(S.a)(a) ? null : o()(a),
                            headers: V,
                            credentials: "include"
                        }
                          , F = Date.now();
                        e(O, q).then(function(e) {
                            if (e.status < 500)
                                return e.json().then(function(t) {
                                    return {
                                        status: e.status,
                                        responseJSON: t
                                    }
                                });
                            var t = new Error(e.statusText);
                            return t.status = e.status,
                            e.json().then(function(e) {
                                throw t.data = e,
                                t.responseJSON = e,
                                t
                            }).catch(function() {
                                throw t.data || (t.responseJSON = {
                                    error_code: 0
                                }),
                                t
                            })
                        }).then(function(e) {
                            if (e.status >= 200 && e.status < 300)
                                return e.responseJSON;
                            var t = new Error(e.responseJSON.error_msg || "error");
                            throw t.responseJSON = e.responseJSON,
                            t.status = e.status,
                            t
                        }).then(function(e) {
                            x(e, {
                                requestTime: F,
                                resTimeConsume: Date.now() - F,
                                reqData: a,
                                resData: e,
                                apiUrl: O,
                                statusCode: 200,
                                cmtURL: I.cmtURL
                            })
                        }).catch(function(e) {
                            !function(e, r) {
                                e && 512 === e.status && e.data && e.data.time && e.data.uri && Object(v.a)(e.data);
                                var c = null
                                  , u = 0
                                  , h = e && e.message;
                                null != e && (c = e.responseJSON,
                                u = W(c)),
                                r && u && (r.statusCode = u,
                                p.a.tracking(r));
                                var g = h ? e.message : o()(e)
                                  , _ = {
                                    op: "real_error",
                                    sub_op: "api_error",
                                    url: t + ":" + O,
                                    params: o()(a || {}),
                                    page_url: location.href,
                                    error_message: g,
                                    status_code: e && e.status,
                                    error_code: u
                                }
                                  , S = !1;
                                if (0 !== u || (f.a.trackingRecord(_),
                                S = !0,
                                T || h)) {
                                    if (parseInt(u, 10) === parseInt(y.AuthenticationFailed.code, 10)) {
                                        var A = document.createEvent("HTMLEvents");
                                        A.initEvent("FORCE_LOGIN", !0, !0),
                                        document.dispatchEvent(A)
                                    } else
                                        S || f.a.trackingRecord(_);
                                    null != b && b || !d.a || s.a.call(d.a, u, c, _),
                                    s.a.call(l, u, c)
                                } else
                                    C(t, n, a, i, l, m, E, b, e.status, N)
                            }(e, {
                                requestTime: F,
                                resTimeConsume: Date.now() - F,
                                reqData: a,
                                resData: e.responseJSON,
                                apiUrl: O,
                                statusCode: e.status,
                                cmtURL: I.cmtURL
                            })
                        })
                    }
                }
            }
              , I = m.a.get(location.host);
            E = {
                apiRetry: C,
                apiRequest: b,
                failHandler: d.a
            },
            t.a = E
        }
        ).call(this, n("BlQd"))
    },
    nGR4: function(e, t, n) {
        "use strict";
        var a = n("QbLZ")
          , r = n.n(a)
          , i = n("GQeE")
          , o = n.n(i)
          , s = n("gDS+")
          , c = n.n(s)
          , l = n("14Xm")
          , u = n.n(l)
          , p = n("4d7F")
          , d = n.n(p)
          , h = n("D3Ub")
          , f = n.n(h)
          , m = n("Yz+Y")
          , g = n.n(m)
          , _ = n("iCc5")
          , v = n.n(_)
          , S = n("V7oC")
          , y = n.n(S)
          , A = n("FYw3")
          , E = n.n(A)
          , C = n("mRg0")
          , b = n.n(C)
          , I = n("q1tI")
          , T = n.n(I)
          , w = n("17x9")
          , N = n.n(w)
          , k = n("3y2h")
          , R = n("tPwT")
          , P = function(e) {
            function t() {
                return v()(this, t),
                E()(this, (t.__proto__ || g()(t)).apply(this, arguments))
            }
            return b()(t, e),
            y()(t, [{
                key: "componentDidMount",
                value: function() {
                    var e = this.props
                      , t = e.msg
                      , n = e.hideBg;
                    Object(k.a)(t, {
                        hideBg: n
                    })
                }
            }, {
                key: "componentWillUnmount",
                value: function() {
                    Object(R.a)()
                }
            }, {
                key: "render",
                value: function() {
                    return null
                }
            }]),
            t
        }(I.PureComponent);
        P.propTypes = {
            hideBg: N.a.bool,
            msg: N.a.string
        },
        P.defaultProps = {
            hideBg: !1,
            msg: ""
        };
        var D = n("mG/U")
          , L = n("okNM")
          , O = n("MpJ2")
          , M = n("KoDT");
        n.d(t, "a", function() {
            return W
        });
        var U = {
            redirectUrl: "/",
            requireLogin: !0,
            fallbackCSR: !1,
            beforeRender: function(e, t, n) {
                return !0
            },
            renderSpinner: function() {
                return T.a.createElement(x, null)
            }
        };
        function W(e, t) {
            return function(n) {
                var a, i, s = (i = a = function(t) {
                    function a() {
                        return v()(this, a),
                        E()(this, (a.__proto__ || g()(a)).apply(this, arguments))
                    }
                    return b()(a, t),
                    y()(a, [{
                        key: "componentDidMount",
                        value: function() {
                            var e = f()(u.a.mark(function e() {
                                var t = this;
                                return u.a.wrap(function(e) {
                                    for (; ; )
                                        switch (e.prev = e.next) {
                                        case 0:
                                            if (!this.props.stores.some(function(e) {
                                                return !e.isServerRendered
                                            })) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 4,
                                            d.a.all(this.props.stores.map(function(e) {
                                                return e.initClientData(t.props.pageInfo)
                                            }));
                                        case 4:
                                            e.next = 7;
                                            break;
                                        case 6:
                                            this.props.stores.forEach(function(e) {
                                                return e.prepareClientData()
                                            });
                                        case 7:
                                            this.props.stores.forEach(function(e) {
                                                return e.finishInitLoading()
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                        }
                                }, e, this)
                            }));
                            return function() {
                                return e.apply(this, arguments)
                            }
                        }()
                    }, {
                        key: "componentDidCatch",
                        value: function(e, t) {
                            return e.message += "_" + c()(t),
                            d.a.reject(e)
                        }
                    }, {
                        key: "render",
                        value: function() {
                            return this.props.stores.every(function(e) {
                                return e.isFinishInitLoading
                            }) ? T.a.createElement(n, null) : a.appConfig.renderSpinner()
                        }
                    }], [{
                        key: "createStores",
                        value: function() {
                            return o()(e).reduce(function(t, n) {
                                return t[n] = new e[n],
                                t
                            }, {})
                        }
                    }]),
                    a
                }(T.a.Component),
                a.displayName = "appProvider(" + (n.displayName || n.name) + ")",
                a.appConfig = r()({
                    dealServerError: function(e) {
                        return "needLogin" === e.errorCode ? (console.warn("string errorCode is deprecated, use number!"),
                        null) : e.errorCode === D.a.AUTHENTICATION_FAILED || t.fallbackCSR ? null : e
                    },
                    errorTemplateName: t.serverTemplateName
                }, U, t),
                a.propTypes = {
                    stores: N.a.arrayOf(L.a.observableObject),
                    pageInfo: N.a.object
                },
                i);
                return Object(L.d)(s)
            }
        }
        var x = function(e) {
            function t() {
                var e, n, a, r;
                v()(this, t);
                for (var i = arguments.length, o = Array(i), s = 0; s < i; s++)
                    o[s] = arguments[s];
                return n = a = E()(this, (e = t.__proto__ || g()(t)).call.apply(e, [this].concat(o))),
                a.timer = null,
                r = n,
                E()(a, r)
            }
            return b()(t, e),
            y()(t, [{
                key: "componentDidMount",
                value: function() {
                    if (Object(M.a)().isNativePlatform) {
                        var e = {
                            errorType: "networkError",
                            params: {
                                title: "手机网络有问题",
                                message: "请检查网络",
                                iconType: "e779"
                            }
                        };
                        this.timer = setTimeout(function() {
                            return Object(O.t)(e).catch(function() {
                                return Object(O.t)(e)
                            })
                        }, 1e4)
                    }
                }
            }, {
                key: "componentWillUnmount",
                value: function() {
                    this.timer && clearTimeout(this.timer)
                }
            }, {
                key: "render",
                value: function() {
                    return T.a.createElement(P, {
                        hideBg: !0
                    })
                }
            }]),
            t
        }(I.Component)
    },
    nlJG: function(e, t, n) {},
    nx6v: function(e, t, n) {
        "use strict";
        var a = {
            CookieKey: {
                AccessToken: "PDDAccessToken",
                ApiUid: "api_uid",
                WebpEnable: "webp",
                UA: "ua",
                AB: "ab",
                SP: "sp",
                GP: "gp",
                UID: "pdd_user_id",
                UIN: "pdd_user_uin",
                UserGrade: "egrp",
                EnableFriendSys: "grayscaleCheck",
                EnableFriendSysV2: "friendsGrayCheck",
                EnableFriendSysBlock: "enableFriendSys"
            },
            LocalStorageKey: {
                AccessToken: "AccessToken",
                ShowAlertDelayLoad: "ShowAlertDelayLoad",
                DelayLoadTimestamp: "DelayLoadTimestamp",
                UID: "0e4f9612e0fbe579",
                UIN: "830d7c3797f9909d",
                NewbeeGift: "0a6afe66ccefef54",
                FreeCouponsIndex: "index_tz",
                DailyBonusPopupIndex: "7a5de4367f649a03",
                CouponExpireIndex: "f716c62e2e3288b1",
                SpikePopupIndex: "d0866c111048f54d",
                CashCouponIndex: "7653fa9ca40ead38",
                LastGoodsID: "LASTGOODSID",
                LastVisitGoods: "c3a4ac3acbffadc9",
                LastGroupOrderID: "LASTGROUPORDERID",
                LastVisitGroup: "72d02a9490f4271b",
                GoodsLikeData: "LIKEDATA",
                MallCollection: "mall_collection",
                SuperSpike: "e4429941e04239f6",
                WeixinInfo: "weixinInfo",
                ReloadAddresses: "reloadAddresses",
                PartnerList: "b493518d3aacfa04",
                OrderInfoCaches: "ORDER_INFO_CACHES",
                CheckAppDownload: "e1adaa118ffc8534",
                AppDownloadUsers: "618bf2394a0be09f",
                InCacheOrderType: "in_cache_order_type",
                Speical99: "speical99",
                OnePurchase: "onePurchase",
                LastRankIndex: "LAST_RANK_INDEX",
                LastVisitData: "lastVisitData",
                SearchHistory: "SEARCH_HISTORY",
                FreeTrial: "58b303885a50357c",
                FreeTrialAlert: "freeTrialAlert",
                LastPaymentType: "LastPaymentType",
                AfterPayed: "afterpayed",
                IndexTopTab: "indexTopTab",
                LastPersonalMsg: "LastPersonalMsg",
                IphoneResultKey: "LuckyWheelIphoneResult",
                AB: "ab",
                SP: "sp",
                GP: "gp",
                UserGrade: "egrp",
                UnpayedAlarm: "92ca653d1cf78902",
                WeChatH5Pay: "WeChatH5Pay",
                SubscribeStatus: "c6476b07198e8483",
                ChatDetailErrorLog: "chatDetailErrorLog",
                FlashGroupsEntryGroupOrderId: "9442b710cca5b1f0",
                FriendsRecommendViewed: "friendsRecommendViewed",
                TabbarUnreadNum: "tabbarUnreadNum",
                TabbarTimelineUnread: "TabbarTimelineUnread",
                EnableFriendSys: "grayscaleCheck",
                EnableFriendSysV2: "friendsGrayCheck",
                EnableFriendSysBlock: "enableFriendSys",
                FlashGroupsCouponLimitHintExpire: "63b3bfa7dfdf22f4",
                ChatListFirstVisit: "chatListFirstVisit",
                ChatListBanner: "C54EC9936654B0A7",
                PincardMuseumVisited: "93FBEFC3DF68056D",
                TimelineReadStatus: "55790604e73d05da",
                TimelineMarkWelcome: "TimelineMarkWelcome",
                TimelineMarkRead: "TimelineMarkRead",
                ForceContactIndex: "forceContactIndex",
                GroupShareInfo: "groupShareInfo",
                DuoduoGroupCouponWindow: "duoduoGroupCouponWindow",
                DailyBonusSignTwiceSharedChannels: "087F448C77D9F393",
                WxCheckPdd: "WxCheckPdd",
                MissionInvitedMaskShownNo: "723d889304ca174c",
                OrderPaidTimes: "order_paid_times"
            },
            SessionStorageKey: {
                PromotionActivitySpikeScrollLeft: "pa_spike_scroll_left",
                CollectionMallIDsCheck: "mall_ids_check",
                CollectionMallID: "mall_id",
                NewListVersion: "305c866edaf1428c",
                SubscribeContent: "9d2fdf29802b5217",
                DelayReloadURL: "ff1c05658e2b717c",
                ChatListIsRetry: "chatListIsRetry",
                GoodsDetailData: "6DDF639E6DDD937E",
                FlashGroupsPreviousData: "1D4B94DE54811B5F",
                UserIsContactTester: "879B8CDE4DEC97C9",
                UnpayedAlarmTime: "unpayed_alarm_time",
                MallNewArrivalsLikeMallsAction: "mall_like_action",
                DriftBottleInfo: "driftBottleInfo"
            },
            ABTestSessionKey: {
                ApiV3: "vpc"
            }
        }
          , r = n("x9OC")
          , i = {
            Default: 0,
            Resubscribe: 1,
            GroupBanner: 2,
            NewUserGroup: 3,
            ABAlert: 4,
            LuckyWheel: 5,
            AfterpayAlert: 6,
            GPAlert: 7,
            PPAlert: 8,
            DefaultV2: 9,
            SMAlert: "SMAlert",
            PortalSubscribeTopBanner: "PortalSubscribeTopBanner",
            GoodsSubscribeTopBanner: "GoodsSubscribeTopBanner",
            NewYearSubscribeTopBanner: "NewYearSubscribeTopBanner",
            CouponShareSubscribeTopBanner: "CouponShareSubscribeTopBanner",
            BirthpetJoinGame: "BirthpetJoinGame",
            BirthpetShareCard: "BirthpetShareCard",
            GroupShareForceContact: "GroupShareForceContact",
            FreeGroupForceContact: "FreeGroupForceContact"
        }
          , o = {
            CouponBatchType: {
                GroupFreeCoupon: 7,
                MallCoupon: 8,
                GoodsCoupon: 9,
                VirtualGoods: 13,
                TZYYCoupon: 16,
                CategoryCoupon: 17,
                RepeatedCoupon: 18
            },
            CouponDisplayType: {
                GroupFreeCoupon: 7,
                MallCoupon: 8,
                TradeCoupon: 9,
                GoodsTypeCoupon: 17,
                Category: 18,
                App: 19,
                AppMobileFare: 20,
                Cash: 21,
                PddCouponDisplayType: 23,
                Anniversary: 24,
                DoubleEleven: 25,
                Exclusive: 26,
                LittleCash: 27,
                Walfare: 28
            },
            CouponStatus: {
                Disabled: 0,
                Available: 1,
                Locked: 2,
                Used: 3
            },
            AppDownloadUrl: {
                CouponList: "download.html?src=weixin&campaign=app_coupon&cid=appcoupon_list",
                CouponListULink: "download.html?src=weixin&campaign=app_coupon&cid=appcoupon_list",
                QQCouponList: "download.html?src=qq&campaign=qq_download&cid=appcoupon_list",
                QQCouponListULink: "download.html?src=qq&campaign=qq_download&cid=appcoupon_list",
                IndexPopup: "download.html?src=weixin&campaign=app_coupon&cid=appcoupon_popup",
                CouponShare: "download.html?src=weixin&campaign=app_coupon&cid=appcoupon_aoc",
                Default: "download.html?src=weixin&campaign=app_coupon&cid="
            },
            CouponPush: {
                API: "coupon/take_coupon_use_token",
                QUERY_DETAIL_API: "api/promotion/query_user_batch_detail?batch_id={0}",
                RECOMMEND_NEW_API: "recommendation/coupon_push?offset={0}&count={1}",
                LANG_TAKE_FAILED: "不符合优惠券领取条件"
            }
        }
          , s = {
            TrackingChannels: ["src", "from", "campaign", "cid", "msgid"],
            TrackingEvent: {
                OpenAddress: "open_address",
                SkipAppGroup: "skip_app_group",
                AlertAppDownload: {
                    Show: "a_a_d_s",
                    Download: "a_a_d_d",
                    Close: "a_a_d_c"
                }
            },
            ReferPageKeys: ["refer_page_name", "refer_page_section", "refer_page_element", "refer_page_id"],
            ReferShareKeys: ["refer_share_id", "refer_share_uid", "refer_share_channel", "refer_share_form"],
            ReferShareMapShort: {
                _sid: "refer_share_id",
                _suid: "refer_share_uid",
                _sc: "refer_share_channel",
                _sf: "refer_share_form"
            }
        }
          , c = {
            ShareChannel: {
                Unknown: "unknown",
                AppMessage: "message",
                Timeline: "timeline",
                QQ: "qq",
                QQZone: "qzone",
                QQWeibo: "qq_weibo",
                SinaWeibo: "weibo"
            },
            ShareResult: {
                Success: "success",
                Fail: "fail",
                Cancel: "cancel",
                Complete: "complete"
            },
            ShareFakeUrl: {
                domain: "http://hz.pin18pin.com/",
                start: "https://open.weixin.qq.com/connect/oauth2/authorize?response_type=code&scope=snsapi_base&appid={0}&redirect_uri={1}"
            }
        }
          , l = {
            WaterMark: {
                Default: "!share_v2",
                WeChatMsg: "!share_v3",
                Share: "!share",
                Transparent: "!transparent",
                None: "",
                NoLogo: "!share_v4",
                Safe: "!share_safe",
                Flagship: "!share_flagship"
            },
            emotionImgCDNDomain: "https://im-emoticon.pinduoduo.com/",
            ImgCDNDomain: "http://pinduoduoimg.yangkeduo.com/",
            AliImageCDN: ["pddtestimg.yangkeduo.com", "omsproductionimg.yangkeduo.com", "img-cn-shanghai.aliyuncs.com", "avatar.yangkeduo.com"],
            TencentImageCDN: ["images.pinduoduo.com", "pinduoduoimg.yangkeduo.com", "testimg.yangkeduo.com", "img1.yangkeduo.com"],
            ImageCDNType: {
                DEFAULT: 0,
                ALI: 1,
                TENCENT: 2
            },
            TENCENT_COMPRESS_DEFAULT: "imageMogr2/format/webp/quality/50"
        }
          , u = {
            PromptType: {
                Default: "prompt_default"
            }
        }
          , p = {
            AlertType: {
                Alert: {
                    Default: "alert_default_v3",
                    AlertNewUserGroup: "alert_new_user_group",
                    AlertAppDownload: "alert_app_download",
                    AlertOpenAppNotification: "alert_open_app_notification",
                    AlertCouponSend: "alert_coupon_send",
                    AlertCouponSendV2: "alert_coupon_send_v2",
                    AlertFreeTrial: "alert_free_trial",
                    IDCardHint: "ID_card_hint",
                    FCLink: "fc_link",
                    FlashGroupsRules: "flash_groups_rules",
                    AssistFreeCouponRules: "assist_free_coupon_rules"
                },
                Confirm: {
                    Default: "confirm_default_v3",
                    ConfirmShipment: "confirm_shipment",
                    ConfirmAppGroup: "confirm_app_group",
                    ConfirmWeChatWapPay: "confirm_wechat_wap_pay",
                    ConfirmWeChatH5Pay: "confirm_wechat_h5_pay",
                    ConfirmAppUpdate: "confirm_app_udpate",
                    ConfirmAppUpdateV2: "confirm_app_udpate_v2",
                    ConfirmAppDownload: "confirm_app_download",
                    ConfirmAppDownloadV2: "confirm_app_download_v2",
                    ConfirmJSPhotoAppUpdate: "confirm_jsphoto_app_update",
                    ConfirmAfterGroupShare: "confirm_after_group_share",
                    ConfirmDefaultV2: "confirm_default_v2",
                    UnshareCancel: "unshare_cancel",
                    UnpayedAlarm: "unpayed_alarm",
                    AttendanceDownload: "attendance_download",
                    AttendanceSignResult: "attendance_sign_result"
                }
            }
        }
          , d = {
            SpecGroupDomain: "m.ishangtong.com",
            GoodsEventTypeWhiteList: [r.a.EventType.LUCKY_DRAW, r.a.EventType.FREE_TRIAL]
        }
          , h = l.ImgCDNDomain
          , f = {
            AuthorizationType: {
                SMS: 1,
                Weibo: 2,
                WeChat: 3,
                QQ: 4
            },
            PaymentType: {
                AliPay: 1,
                WeChat: 2,
                QQPay: 3,
                ApplePay: 4,
                AliPayDirectDebit: 5,
                FriendPay: 6,
                HBInstallmentPay: 7,
                AliPayV2: 8,
                UnionPay: 9
            },
            foldedPaymentTypes: [1, 5],
            GroupStatus: {
                OnGoing: 0,
                Success: 1,
                Failed: 2
            },
            GroupRole: {
                NotInGroup: 0,
                Member: 1,
                Lead: 2
            },
            RegionType: {
                Province: "1",
                City: "2",
                District: "3"
            },
            Region: {
                China: "1"
            },
            AddressClass: {
                Default: "1",
                Common: "0"
            },
            Order: {
                SourceType: {
                    Default: 0,
                    Auto: 1
                }
            },
            OrderStatus: {
                Unconfirmed: "0",
                Confirmed: "1",
                Cancelled: "2"
            },
            PaymentStatus: {
                Unpayed: "0",
                Payed: "2",
                RefundApplied: "3",
                Refunded: "4"
            },
            ShipmentStatus: {
                Unshipped: "0",
                Shipping: "1",
                Received: "2"
            },
            rateStatus: {
                rateEnable: "1",
                rateUnable: "0"
            },
            CommentStatus: {
                NoComment: 0,
                ReevaluateEnable: 1,
                Reevaluated: 2,
                EvaluateUnable: 3,
                ReevaluatedUnable: 4
            },
            OrderCombinedStatus: {
                Unpayed: 0,
                Unconfirmed: 1,
                Confirmed: 2,
                Shipping: 3,
                Received: 4,
                Cancelled: 5,
                UnshippedRefunding: 6,
                UnshippedRefunded: 7,
                ShippingRefunding: 8,
                ShippingRefunded: 9,
                Expired: 10,
                UnconfirmedRefunding: 11,
                UnconfirmedRefunded: 12,
                ConfirmedRefunding: 13,
                ReceivedRefunded: 14,
                Deleted: 15
            },
            CompaintConstFlowType: {
                COMPLAINT_NULL_M1: -1,
                COMPLAINT_INIT_0: 0,
                COMPLAINT_SALES_DEALING_1: 1,
                COMPLAINT_SERVICE_INIT_2: 2,
                COMPLAINT_SERVICE_DEALING_3: 3,
                COMPLAINT_REFUNDING_4: 4,
                COMPLAINT_REFUNDED_SUCC_5: 5,
                COMPLAINT_CANCELED_6: 6,
                COMPLAINT_FAILED_7: 7,
                COMPLAINT_END_8: 8,
                COMPLAINT_WAIT_USER_DEAL_9: 9,
                COMPLAINT_WAIT_USER_SEND_10: 10,
                COMPLAINT_WAIT_SALES_SEND_COMFIRM_11: 11,
                COMPLAINT_FAIL_12: 12,
                COMPLAINT_FAIL_EXPIRE_13: 13,
                COMPLAINT_WAIT_SALES_SEND_DEAL_14: 14,
                COMPLAINT_WAIT_USER_DEAL_15: 15,
                COMPLAINT_EXCHANGE_FINISH_16: 16,
                COMPLAINT_EXCHANGE_CLOSE_17: 17,
                COMPLAINT_WAIT_USER_CONFIRM_18: 18
            },
            SkuStatus: {
                OnSale: "ONSALE",
                InStock: "INSTOCK",
                Unavailable: "UNAVAILABLE"
            },
            WaterMark: l.WaterMark,
            CDNConstant: l,
            Mall: {
                NoCS: "此商家暂未开启在线客服功能",
                NoCSOnline: {
                    NormalMall: "当前没有在线客服，在线客服的服务时间是9:00~20:00。您的话将会变成留言",
                    DefaultMall: "在线客服的服务时间是9:00~18:00。您的话将会变成留言"
                },
                PddMall: [1, 11],
                ServiceStart: 9,
                ServiceEnd: {
                    NormalMall: 20,
                    DefaultMall: 18
                }
            },
            GoodsType: r.a.GoodsType,
            EVENT_TYPE: r.a.EventType,
            OrderType: {
                All: 0,
                PendingPay: 1,
                Shipping: 2,
                Collecting: 3,
                Evaluating: 4
            },
            OrderSequence: [0, 1, 5, 2, 3, 4],
            OrderDesc: {
                Received: "已签收"
            },
            ForceContactBound: 5,
            ForceContactHighBound: 10,
            OFFICIAL_MALL_ID: {
                Online: "606",
                Hutaojie: "1",
                Weipin: "16"
            },
            PROBLEM_TYPE_DESC: {
                1: "未收到货",
                2: "水果破损腐烂",
                3: "商品少发漏发发错",
                4: "商品与描述不一致",
                5: "退款过程遇到问题",
                0: "其他"
            },
            CookieKey: a.CookieKey,
            LocalStorageKey: a.LocalStorageKey,
            SessionStorageKey: a.SessionStorageKey,
            AlertType: p.AlertType,
            ShareChannel: c.ShareChannel,
            IPServer: {
                Host: "",
                RegionType: {
                    Province: "province",
                    Region: "region",
                    RegionInfo: "region_info"
                },
                BanRegions: ["广东 广州", "广东 "],
                BanProvinces: ["广东"]
            },
            BanRegions: ["广东 广州", "广东 "],
            Platform: {
                WeChat: "wechat",
                IOS: "ios",
                Android: "Android",
                Weibo: "weibo",
                QQ: "qq",
                WP: "wp",
                Unknown: "unknown"
            },
            Upaiyun: {
                DefaultImg: h + "base/default.png",
                DefaultImgSquare: h + "base/default_square.png",
                BaseAvatar: h + "base/avatar_4_64.png",
                ShareImg: h + "base/share_logo.jpg"
            },
            Device: {
                Android: "android",
                IPad: "ipad",
                IPhone: "iphone",
                WP: "windows phone"
            },
            APIRetryLimit: 3,
            CDNImgHostName: h,
            ImprTime: 1e3,
            ImprTimeTest: 700,
            CouponBatchType: o.CouponBatchType,
            CouponDisplayType: o.CouponDisplayType,
            CouponStatus: o.CouponStatus,
            ContactURLType: {
                LowPrice: 1,
                HighPrice: 2
            },
            TrackingChannels: s.TrackingChannels,
            TrackingEvent: s.TrackingEvent,
            TrackingKeys: s,
            LotteryStatus: {
                Start: 0,
                BeforeConfirm: 1,
                Confirm: 2,
                Complete: 3
            },
            NativeStorageKey: {
                CheckUpdateTime: "check_update_time"
            },
            AppDownloadUrl: {
                Default: "download.html",
                IOS: "https://itunes.apple.com/cn/app/pin-duo-duo/id1044283059?l=zh&mt=8",
                Android: "http://pinduoduo.oss-cn-shanghai.aliyuncs.com/android/pinduoduo_latest.apk"
            },
            AppCommentsUrl: {
                IOS: "itms-apps://itunes.apple.com/us/app/apple-store/id1044283059",
                Android: "market://details?id=com.xunmeng.pinduoduo"
            },
            QueryTag: {
                Skip: {
                    AppGroup: "app_group"
                }
            },
            EventType: {
                Default: 0,
                Lottery: 1,
                Spike: 2,
                FreeGroup: 3,
                TwoForOne: 4,
                SuperSpike: 5,
                NewUserGroup: 6,
                FreeTrial: 7,
                CapitalGift: 8,
                CapitalGiftLottery: 9,
                Tzyy: 10,
                DepositeGroup: 11
            },
            LastVisitDuration: {
                Goods: 864e5,
                Group: 864e5
            },
            NoLongerPromptAppDownload: "-1",
            AppDownloadUsersMaxNum: 10,
            ForceContactUIDThreshold: {
                minNumber: 2,
                maxNumber: 4
            },
            GoodsCat: {
                Fruit: 84,
                Crab: 103
            },
            PromotionType: {
                SuperBrand: "super_brand",
                Event618: "mid_year"
            },
            AuthorizeRequest: {
                Time: "7200000",
                Length: 32
            },
            GroupOrderType: {
                Default: 0,
                ZCJB: 1
            },
            GroupBannerV2AppID: [1, 2, 3, 25],
            QRCodeType: i,
            CompressPipe: {
                Default: "750w_1l_50Q",
                Notification: "100w_1l_50Q",
                GroupShare: "434w_0l_90Q"
            },
            ApplePaySupportStatus: {
                Support: 0,
                NotSupport: 1,
                VersionTooLow: 2,
                NotBindChinaUnionPayCard: 3
            },
            BeiTaiRate: 60,
            ForceContactAppIDs: [1, 2, 3, 26],
            GalleryType: {
                Top: "1",
                Detail: "2",
                Video: "6"
            },
            WechatAuthType: {
                Base: "BASE",
                UserInfo: "USERINFO"
            },
            CompleteLotteryHostname: "m.ishangtong.com",
            PinSocket: {
                KEEP_ALIVE_INTERVAL: 3e4,
                REQUEST_ID_SEED: 1,
                NATIVE_NOTIFICATION_NAME: "PDDReceiveSocketMessage",
                HandlerType: {
                    Open: 0,
                    Close: 1,
                    Authentication: 2,
                    Message: 3
                },
                MinSupportVersion: {
                    Android: "4.3"
                },
                ClientType: {
                    Android: "android",
                    IOS: "ios",
                    Web: "web"
                },
                WebSocketType: {
                    Push: 1,
                    Chat: 2
                },
                doCmtCmd: ["latest_remain_mall_conversations", "mall_online_status", "unread_msg_count", "unread_friend_msg_count", "assign_cs_logic", "mark_read", "send_message", "send_friend_message"],
                NewPushDomainRate: 100
            },
            Express: {
                NotShowExpressOvertime: 7776e3,
                SelfLogisticsShippingID: 180,
                OverseaExpressShippingID: 149
            },
            ShareType: {
                WeChatSession: 1,
                WeChatTimeline: 2,
                Weibo: 3,
                QQChatSession: 4,
                QQZone: 5,
                TencentWeibo: 6,
                WeChatSessionApp: 7,
                WeChatTimelineImage: 8,
                WeChatTimelineImageWithNoSDK: 9,
                WeChatSessionImage: 10,
                QQChatSessionImage: 11,
                QQZoneImage: 12,
                WeiboImage: 13,
                Friends: 14,
                WechatBigImage: 15
            },
            PromptType: u.PromptType,
            VnsConstant: d
        };
        t.a = f
    },
    o1JZ: function(e, t, n) {},
    "ouH+": function(e, t, n) {
        "use strict";
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i)
          , s = n("3OdE")
          , c = n("ii9O")
          , l = n("SJUw")
          , u = n.n(l)
          , p = n("xnWZ")
          , d = n("b5fu")
          , h = n("tWR7")
          , f = n("IgcI")
          , m = n("n2/S")
          , g = {
            BirthpetStrategy: "BirthpetStrategy",
            LotteryRule: 1,
            PortalLottery: 2,
            GroupBanner: 3,
            OrderContact: 4,
            Group: 5,
            GroupModal: 6,
            PortalFreeTrial: 7,
            PortalPromotionSlip: 8,
            ShowShareTimeline: 9,
            ShowGroupTitlePrefix: 10,
            GroupBuyButtonText: 11,
            LaunchAPPTimeLineShare: 12,
            Portal: 13,
            ShowGroupLotteryRecmmend: 14,
            ShowLeadAttentionImg: 15,
            ChatListBanner: 28
        }
          , _ = {
            BanList: 2,
            Eco: 3,
            ZJ: 4,
            SubEco: 5,
            Other: 6
        }
          , v = {
            PortalLottery: {
                Goods: 1,
                Icon: 2
            },
            PortalFreeTrial: {
                Goods: 1,
                Icon: 2
            }
        }
          , S = {};
        S[_.BanList] = {},
        S[_.BanList][g.LotteryRule] = 0,
        S[_.BanList][g.PortalLottery] = 0,
        S[_.BanList][g.GroupBanner] = 0,
        S[_.BanList][g.OrderContact] = 0,
        S[_.BanList][g.Group] = 0,
        S[_.BanList][g.GroupModal] = 0,
        S[_.BanList][g.PortalFreeTrial] = 0,
        S[_.BanList][g.PortalPromotionSlip] = 0,
        S[_.BanList][g.BirthpetStrategy] = 0,
        S[_.BanList][g.ShowShareTimeline] = 0,
        S[_.BanList][g.ShowGroupTitlePrefix] = 1,
        S[_.BanList][g.GroupBuyButtonText] = 0,
        S[_.BanList][g.LaunchAPPTimeLineShare] = 0,
        S[_.BanList][g.Portal] = 0,
        S[_.BanList][g.ShowGroupLotteryRecmmend] = 0,
        S[_.BanList][g.ShowLeadAttentionImg] = 0,
        S[_.BanList][g.ChatListBanner] = 0,
        S[_.Eco] = {},
        S[_.Eco][g.LotteryRule] = 0,
        S[_.Eco][g.PortalLottery] = 0,
        S[_.Eco][g.GroupBanner] = 1,
        S[_.Eco][g.OrderContact] = 0,
        S[_.Eco][g.Group] = 0,
        S[_.Eco][g.GroupModal] = 0,
        S[_.Eco][g.PortalFreeTrial] = 0,
        S[_.Eco][g.PortalPromotionSlip] = 0,
        S[_.Eco][g.BirthpetStrategy] = 0,
        S[_.Eco][g.ShowShareTimeline] = 0,
        S[_.Eco][g.ShowGroupTitlePrefix] = 0,
        S[_.Eco][g.GroupBuyButtonText] = 0,
        S[_.Eco][g.LaunchAPPTimeLineShare] = 0,
        S[_.Eco][g.Portal] = 1,
        S[_.Eco][g.ShowGroupLotteryRecmmend] = 0,
        S[_.Eco][g.ShowLeadAttentionImg] = 1,
        S[_.Eco][g.ChatListBanner] = 1,
        S[_.ZJ] = {},
        S[_.ZJ][g.LotteryRule] = 0,
        S[_.ZJ][g.PortalLottery] = 0,
        S[_.ZJ][g.GroupBanner] = 1,
        S[_.ZJ][g.OrderContact] = 0,
        S[_.ZJ][g.Group] = 0,
        S[_.ZJ][g.GroupModal] = 0,
        S[_.ZJ][g.PortalFreeTrial] = v.PortalFreeTrial.Goods,
        S[_.ZJ][g.PortalPromotionSlip] = 0,
        S[_.ZJ][g.BirthpetStrategy] = 0,
        S[_.ZJ][g.ShowShareTimeline] = 0,
        S[_.ZJ][g.ShowGroupTitlePrefix] = 0,
        S[_.ZJ][g.GroupBuyButtonText] = 0,
        S[_.ZJ][g.LaunchAPPTimeLineShare] = 0,
        S[_.ZJ][g.Portal] = 1,
        S[_.ZJ][g.ShowGroupLotteryRecmmend] = 0,
        S[_.ZJ][g.ShowLeadAttentionImg] = 1,
        S[_.ZJ][g.ChatListBanner] = 1,
        S[_.SubEco] = {},
        S[_.SubEco][g.LotteryRule] = 1,
        S[_.SubEco][g.PortalLottery] = v.PortalLottery.Goods,
        S[_.SubEco][g.GroupBanner] = 1,
        S[_.SubEco][g.OrderContact] = 1,
        S[_.SubEco][g.Group] = 0,
        S[_.SubEco][g.GroupModal] = 0,
        S[_.SubEco][g.PortalFreeTrial] = v.PortalFreeTrial.Goods,
        S[_.SubEco][g.PortalPromotionSlip] = 1,
        S[_.SubEco][g.BirthpetStrategy] = 2,
        S[_.SubEco][g.ShowShareTimeline] = 1,
        S[_.SubEco][g.ShowGroupTitlePrefix] = 0,
        S[_.SubEco][g.GroupBuyButtonText] = 1,
        S[_.SubEco][g.LaunchAPPTimeLineShare] = 0,
        S[_.SubEco][g.Portal] = 1,
        S[_.SubEco][g.ShowGroupLotteryRecmmend] = 1,
        S[_.SubEco][g.ShowLeadAttentionImg] = 1,
        S[_.SubEco][g.ChatListBanner] = 1,
        S[_.Other] = {},
        S[_.Other][g.LotteryRule] = 1,
        S[_.Other][g.PortalLottery] = v.PortalLottery.Goods,
        S[_.Other][g.GroupBanner] = 1,
        S[_.Other][g.OrderContact] = 1,
        S[_.Other][g.Group] = 1,
        S[_.Other][g.GroupModal] = 1,
        S[_.Other][g.PortalFreeTrial] = v.PortalFreeTrial.Goods,
        S[_.Other][g.PortalPromotionSlip] = 1,
        S[_.Other][g.BirthpetStrategy] = 2,
        S[_.Other][g.ShowShareTimeline] = 1,
        S[_.Other][g.ShowGroupTitlePrefix] = 0,
        S[_.Other][g.GroupBuyButtonText] = 1,
        S[_.Other][g.LaunchAPPTimeLineShare] = 1,
        S[_.Other][g.Portal] = 1,
        S[_.Other][g.ShowGroupLotteryRecmmend] = 1,
        S[_.Other][g.ShowLeadAttentionImg] = 1,
        S[_.Other][g.ChatListBanner] = 1;
        var y = {
            Grade: {
                Scene: g,
                Role: _,
                Result: S,
                ExtraField: v
            }
        }
          , A = y.Grade
          , E = A.ExtraField;
        function C(e) {
            e = e || {},
            this.isMe = !0 === e.isMe || null == e.isMe,
            this.initGrade(e.grade),
            this.initUID(e.uid),
            this.initAccessToken(e.accessToken)
        }
        C.prototype = {
            isMe: !0,
            grade: A.Role.BanList,
            initGrade: function(e) {
                e = parseInt(e, 10),
                A.Result[e] ? this.grade = e : this.grade = A.Role.BanList
            },
            getResultByScene: function(e) {
                return A.Result[this.grade][e]
            },
            getLotteryRule: function(e) {
                return this.getResultByScene(A.Scene.LotteryRule) ? "说明" : ""
            },
            getPromoteLotteryIcon: function() {
                return !!this.getResultByScene(A.Scene.LotteryRule)
            },
            getShowPortalLotteryGoods: function() {
                return !!(this.getResultByScene(A.Scene.PortalLottery) & E.PortalLottery.Goods)
            },
            getShowPortalLotteryIcon: function() {
                return !!(this.getResultByScene(A.Scene.PortalLottery) & E.PortalLottery.Icon)
            },
            getGroupBannerContact: function() {
                return !!this.getResultByScene(A.Scene.GroupBanner)
            },
            getCreateOrderContact: function() {
                return !!this.getResultByScene(A.Scene.OrderContact)
            },
            getGroupPageContact: function() {
                return !!this.getResultByScene(A.Scene.Group)
            },
            getPortalPageContact: function() {
                return !!this.getResultByScene(A.Scene.Portal)
            },
            showSharePointer: function(e) {
                return (e = parseInt(e, 10) || this.grade) !== A.Role.BanList
            },
            getGroupModal: function() {
                return !!this.getResultByScene(A.Scene.GroupModal)
            },
            getShowPortalFreeTrialGoods: function() {
                return !!(this.getResultByScene(A.Scene.PortalFreeTrial) & E.PortalFreeTrial.Goods)
            },
            getShowPortalFreeTrialIcon: function() {
                return !!(this.getResultByScene(A.Scene.PortalFreeTrial) & E.PortalFreeTrial.Icon)
            },
            getShowPortalPromotionSlip: function() {
                return !!this.getResultByScene(A.Scene.PortalPromotionSlip)
            },
            getTopBannerSubscribe: function() {
                return this.getGroupBannerContact()
            },
            getBirthpetStrategy: function() {
                var e = this.getResultByScene(A.Scene.BirthpetStrategy);
                return {
                    isForceContact: 2 === e,
                    isAppDownload: e >= 1
                }
            },
            getPortalShowAssist: function() {
                return !!this.getResultByScene(A.Scene.PortalShowAssist)
            },
            getChatListBanner: function() {
                return !!this.getResultByScene(A.Scene.ChatListBanner)
            },
            getShowShareTimeline: function() {
                return !!this.getResultByScene(A.Scene.ShowShareTimeline)
            },
            getShowGroupTitlePrefix: function() {
                return !!this.getResultByScene(A.Scene.ShowGroupTitlePrefix)
            },
            getShowGroupLotteryRecmmend: function() {
                return !!this.getResultByScene(A.Scene.ShowGroupLotteryRecmmend)
            },
            getShowLeadAttentionImg: function() {
                return !!this.getResultByScene(A.Scene.ShowLeadAttentionImg)
            },
            getGroupBuyButtonText: function() {
                return !!this.getResultByScene(A.Scene.GroupBuyButtonText)
            },
            getGroupDetailMainButtonText: function() {
                return !!this.getResultByScene(A.Scene.GroupDetailMainButtonText)
            },
            getLaunchAPPTimeLineShare: function() {
                return !!this.getResultByScene(A.Scene.LaunchAPPTimeLineShare)
            },
            uid: 0,
            initUID: function(e) {
                this.uid = parseInt(e, 10) || 0
            },
            accessToken: "",
            initAccessToken: function(e) {
                this.accessToken = e || ""
            }
        };
        var b = C
          , I = n("uf4C").a.getInstance()
          , T = {}
          , w = s.a.constant
          , N = s.a.error
          , k = s.a.get(location.host)
          , R = {
            Unknown: 0,
            Phone: 1,
            Weibo: 2,
            WeChat: 3,
            QQ: 4
        }
          , P = {
            Base: "snsapi_base",
            Userinfo: "snsapi_userinfo"
        }
          , D = {
            LoginVerifyRisk: 54002,
            LoginForbidden: 54003,
            OtherForbiden: 54004
        };
        T = {
            selfInfo: {
                model: b,
                instance: null,
                getInstance: function(e) {
                    return (!this.instance || e && this.instance.grade !== e) && (this.instance = new this.model({
                        grade: e || T.getGrade() || y.Grade.Role.BanList
                    })),
                    this.instance
                }
            },
            getAccessToken: function() {
                return localStorage.getItem("AccessToken")
            },
            hasLogin: function() {
                return this.hasAccessToken()
            },
            hasAccessToken: function() {
                return null != this.getAccessToken()
            },
            setAccessToken: function(e) {
                d.a.saveToLocalStorage("AccessToken", e);
                var t = {};
                t[w.CookieKey.AccessToken] = e,
                d.a.setCookie(t)
            },
            setAccessTokenOnNative: function(e) {
                p.b.isNativeLoginVersion ? u.a.callNative("AMUser", "setAccessToken", {
                    access_token: e
                }) : p.b.isNativePlatform() && u.a.callNative("JSStorage", "setSecure", {
                    key: "__ACCESS_TOKEN__",
                    value: e
                })
            },
            setWeixinInfo: function(e) {
                d.a.saveToLocalStorage("weixinInfo", e)
            },
            setCustomerUID: function(e) {
                d.a.saveToLocalStorage("searchUID", e)
            },
            getAvatarURL: function(e, t) {
                return d.a.getAvatarURL(e, k.shop.logo, t)
            },
            authenticate: function(e, t, n) {
                var a = function() {
                    if (e == w.AuthorizationType.Weibo)
                        return k.RedirectURI.Weibo
                }();
                u.a.callNative("JSLogin", "authenticate", {
                    type: e,
                    redirect_uri: a
                }, t, n, !0)
            },
            ensureLogin: function(e, t, n, a, r, i) {
                this.hasAccessToken() ? d.a.call(e) : this.login(null, null, e, t, n, a, r, i)
            },
            login: function(e, t, n, a, r, i, o, s) {
                var l = this;
                if (!l.isLogin) {
                    l.isLogin = !0;
                    var g = function() {
                        switch (e) {
                        case w.AuthorizationType.SMS:
                            return k.AppID.SMS;
                        case w.AuthorizationType.Weibo:
                            return k.AppID.Weibo;
                        case w.AuthorizationType.WeChat:
                            return k.AppID.WeChat;
                        case w.AuthorizationType.QQ:
                            return p.b.isNativePlatform() ? k.AppID.QQ : k.AppID.QQPublic;
                        default:
                            return p.b.isWeChatPlatform() ? k.AppID.WeChat : p.b.isWeiboPlatform() ? k.AppID.Weibo : p.b.isQQPlatform() ? p.b.isEmbeddedBrowser() ? k.AppID.QQPublic : k.AppID.QQ : 0
                        }
                    }()
                      , _ = function(e, t) {
                        var n = e || P.Base
                          , a = t || (r || location.href).split("#")[0];
                        location.href = "https://open.weixin.qq.com/connect/oauth2/authorize?" + h.a.buildQuery({
                            response_type: "code",
                            scope: n,
                            appid: k.ApiKey.WeChat,
                            redirect_uri: a,
                            state: n === P.Userinfo ? w.WechatAuthType.UserInfo : w.WechatAuthType.Base
                        }) + "#wechat_redirect"
                    }
                      , v = function(e) {
                        m.a.apiRequest("POST", "login", e, function(e) {
                            if (l.onLoginSuccess(e),
                            l.isLogin = !1,
                            d.a.call(n),
                            !p.b.isEmbeddedBrowser() || p.b.isWeiboPlatform())
                                return o ? c.a.back() : c.a.reload(r)
                        }, function(e, t) {
                            l.isLogin = !1;
                            var n = t || {}
                              , r = n.verify_auth_token
                              , i = n.verify_ttl;
                            return e === parseInt(N.NeedAuthenticationLogin.code, 10) && p.b.isWeChatPlatform() ? _(P.Userinfo) : e === D.LoginVerifyRisk ? c.a.reload("psnl_verification.html?VerifyAuthToken=" + r + "&from=" + encodeURIComponent(location.href)) : e === D.LoginForbidden ? c.a.reload("login_error.html?ttl=" + i + "&from=" + encodeURIComponent(location.href)) : e === D.OtherForbiden ? f.default.showToast(t.message || "登录不成功，请稍后再试") : void d.a.call(a, e)
                        }, !0)
                    }
                      , S = function(t) {
                        var n = {
                            app_id: g
                        };
                        return e == w.AuthorizationType.WeChat ? n.code = t.auth_code : e == w.AuthorizationType.Weibo ? (n.access_token = t.access_token,
                        n.uid = t.uid) : e == w.AuthorizationType.QQ ? (n.access_token = t.access_token,
                        n.open_id = t.open_id) : e == w.AuthorizationType.SMS && (n.mobile = t.mobile,
                        n.code = t.code),
                        n
                    }
                      , y = function() {
                        var e = {
                            from: r || location.href
                        };
                        o && (e.should_back = "1");
                        var t = "/login.html?" + h.a.buildQuery(e);
                        return i ? c.a.forward(t) : c.a.reload(t)
                    };
                    l.logout(function() {
                        if (p.b.isEmbeddedBrowser()) {
                            var e = h.a.getParameter("code")
                              , i = h.a.getParameter("state")
                              , o = (r || location.href).split("#")[0];
                            if (null == e || e.length <= 0) {
                                if (p.b.isWeChatPlatform())
                                    s && s.forceLoginWithAuth ? _(P.Userinfo, o) : _(P.Base, o);
                                else if (p.b.isWeiboPlatform()) {
                                    if (null == t)
                                        return y();
                                    var f = S(t);
                                    v(f)
                                } else
                                    p.b.isQQPlatform() && (location.href = "https://open.mp.qq.com/connect/oauth2/authorize?" + h.a.buildQuery({
                                        response_type: "code",
                                        scope: "snsapi_base",
                                        appid: k.ApiKey.QQPublic,
                                        redirect_uri: k.RedirectURI.QQConnect + "?" + h.a.buildQuery({
                                            refer: o
                                        })
                                    }) + "#qq_redirect");
                                return
                            }
                            o = h.a.buildURL({
                                code: null,
                                state: null
                            }, o),
                            c.a.replaceURL(o);
                            var m = {
                                code: e,
                                app_id: g
                            };
                            i === w.WechatAuthType.UserInfo && (m.is_auth = 1);
                            var A = h.a.getParameter("partner_id");
                            A && (m.partner_id = A),
                            p.b.isWeiboPlatform() && (m.redirect_uri = k.RedirectURI.Weibo),
                            v(m)
                        } else if (p.b.isNativeLoginVersion) {
                            var E = s && s.appLoginType ? s.appLoginType : 0;
                            u.a.callNative("JSNavigation", "modal", {
                                type: "login",
                                props: {
                                    login_type: E,
                                    complete: function(e, t) {
                                        0 === e ? (l.onLoginSuccess(t),
                                        l.isLogin = !1,
                                        n || (n = function() {
                                            c.a.reload(r)
                                        }
                                        ),
                                        d.a.call(n)) : e === parseInt(N.NativeUserCancel.code, 10) ? (l.isLogin = !1,
                                        s && s.handleNativeUserCancel ? s.handleNativeUserCancel() : d.a.call(a, e)) : (l.isLogin = !1,
                                        d.a.call(a, e))
                                    }
                                }
                            })
                        } else {
                            if (null == t)
                                return y();
                            var C = S(t);
                            v(C)
                        }
                    })
                }
            },
            onLoginSuccess: function(e) {
                e.uid && (this.userID = e.uid),
                e.uin && (this.userUIN = e.uin);
                var t = e.access_token
                  , n = o()(e.weixin);
                if (this.setWeixinInfo(n),
                this.setAccessToken(t),
                this.setAccessTokenOnNative(t),
                e.partner_id) {
                    var a = [];
                    try {
                        var r = localStorage.getItem(w.LocalStorageKey.PartnerList);
                        a = JSON.parse(r) || []
                    } catch (e) {}
                    a.push(e.partner_id.toString()),
                    d.a.saveToLocalStorage(w.LocalStorageKey.PartnerList, o()(a))
                }
            },
            logout: function(e) {
                this.setAccessToken(null),
                this.setAccessTokenOnNative(null),
                this.setWeixinInfo(null),
                this.setCustomerUID(null),
                this.updateUserAB({
                    is_ab: null,
                    spid: null,
                    gpid: null
                }),
                this.updateGrade(),
                localStorage.removeItem(w.LocalStorageKey.GoodsLikeData),
                this.userID = null,
                this.userUIN = null,
                d.a.saveToLocalStorage(w.LocalStorageKey.PartnerList),
                p.b.isNativePlatform() ? u.a.callNative("JSLogin", "logout", null, function() {
                    d.a.call(e)
                }, function() {
                    d.a.call(e)
                }) : d.a.call(e)
            },
            setAppDownloadStatus: function(e) {
                d.a.saveToLocalStorage(w.LocalStorageKey.CheckAppDownload, e)
            },
            clearUserStorage: function() {
                this.setAccessToken(null),
                this.setWeixinInfo(null),
                this.setCustomerUID(null),
                this.updateUserAB({
                    is_ab: null,
                    spid: null,
                    gpid: null
                }),
                this.updateGrade(),
                this.userID = null,
                d.a.saveToLocalStorage(w.LocalStorageKey.PartnerList),
                d.a.saveToLocalStorage(w.LocalStorageKey.SubscribeStatus)
            },
            getDownloadSrc: function() {
                var e = "browser";
                return p.b.isWeChatPlatform() ? e = "weixin" : p.b.isWeiboPlatform() ? e = "weibo" : p.b.isQQPlatform() && (e = "qq"),
                e
            },
            getAppDownloadUsers: function() {
                var e = localStorage.getItem(w.LocalStorageKey.AppDownloadUsers) || "";
                return e.length > 0 ? e.split("|") : []
            },
            checkMeAppDownload: function() {
                var e = d.a.getSelfUID().toString();
                return (localStorage.getItem(w.LocalStorageKey.AppDownloadUsers) || "").indexOf(e) >= 0
            },
            saveMeAppDownload: function() {
                if (!this.checkMeAppDownload()) {
                    var e = this.getAppDownloadUsers()
                      , t = e.length;
                    t >= w.AppDownloadUsersMaxNum && e.splice(0, t - w.AppDownloadUsersMaxNum + 1),
                    e.push(d.a.getSelfUID().toString()),
                    d.a.saveToLocalStorage(w.LocalStorageKey.AppDownloadUsers, e.join("|"))
                }
            },
            isAppDownloadRecord: function() {
                return !!this.checkMeAppDownload() || (localStorage.getItem(w.LocalStorageKey.CheckAppDownload) || "") > Date.now()
            },
            alarmAppDownload: function() {},
            updateUserAB: function(e) {
                var t = this;
                [[e.is_ab, "AB"], [e.spid, "SP"], [e.gpid, "GP"]].forEach(function(e) {
                    void 0 !== e[0] && t.updateIsAB(e[0], e[1])
                })
            },
            setAppLoginType: function(e) {
                this.loginType = parseInt(e, 10) || 0
            },
            getAppLoginType: function() {
                return this.loginType
            },
            isAppPhoneLogin: function() {
                return this.loginType === R.Phone
            },
            isAppWeiboLogin: function() {
                return this.loginType === R.Weibo
            },
            isAppWeChatLogin: function() {
                return this.loginType === R.WeChat
            },
            isAppQQLogin: function() {
                return this.loginType === R.QQ
            },
            updateIsAB: function(e, t) {
                t = t || "AB";
                var n = w.CookieKey[t]
                  , a = w.LocalStorageKey[t]
                  , r = {};
                if (null == e)
                    return r[n] = null,
                    d.a.setCookie(r),
                    void localStorage.removeItem(a);
                var i = e ? "1" : "0";
                r[n] = {
                    msec: 864e5,
                    value: i
                },
                d.a.setCookie(r),
                localStorage.setItem(a, o()({
                    ttl: Date.now() + 864e5,
                    value: i
                }))
            },
            isAB: function(e, t) {
                t = t || "AB";
                var n = this
                  , a = !1
                  , r = w.CookieKey[t]
                  , i = w.LocalStorageKey[t]
                  , o = "";
                try {
                    var s = JSON.parse(localStorage.getItem(i)) || {};
                    s && s.value && s.ttl && parseInt(s.ttl, 10) > Date.now() && (o = s.value)
                } catch (e) {}
                var c = d.a.getCookieByName(r) || o;
                if (a = "1" === c,
                c.length <= 0) {
                    if (n.requestAB)
                        return d.a.call(e, a),
                        a;
                    n.requestAB = !0,
                    m.a.apiRequest("GET", "user/is_ab", null, function(r) {
                        switch (t) {
                        case "AB":
                            a = r.is_ab;
                            break;
                        case "SP":
                            a = r.spid;
                            break;
                        case "GP":
                            a = r.gpid
                        }
                        n.updateUserAB(r),
                        d.a.call(e, a),
                        n.requestAB = !1
                    }, function() {
                        n.requestAB = !1,
                        d.a.call(e, a)
                    }, !1, !1, !0)
                } else
                    d.a.call(e, a);
                return a
            },
            setValue: function(e, t, n) {
                var a = {}
                  , r = ""
                  , i = "";
                if ("uid" === e ? (r = w.LocalStorageKey.UID,
                i = w.CookieKey.UID) : "uin" === e && (r = w.LocalStorageKey.UIN,
                i = w.CookieKey.UIN),
                null == t)
                    return this[e] = null,
                    "undefined" != typeof localStorage && localStorage.removeItem(r),
                    a[i] = null,
                    void d.a.setCookie(a);
                this[e] = "number" === n ? parseInt(t, 10) || 0 : t,
                "undefined" != typeof localStorage && localStorage.setItem(r, this[e].toString(36)),
                a[i] = this[e],
                d.a.setCookie(a)
            },
            set userID(e) {
                this.setValue("uid", e, "number")
            },
            set userUIN(e) {
                this.setValue("uin", e)
            },
            get userID() {
                return this.uid || (this.uid = d.a.getSelfUID() || parseInt(d.a.getCookieByName(w.CookieKey.UID), 10) || 0),
                this.uid
            },
            updateGrade: function(e) {
                this.grade = e;
                var t = w.CookieKey.UserGrade
                  , n = w.LocalStorageKey.UserGrade
                  , a = {};
                if (null == e)
                    return a[t] = null,
                    d.a.setCookie(a),
                    void localStorage.removeItem(n);
                e = parseInt(e, 10),
                a[t] = {
                    msec: 6e5,
                    value: e
                },
                d.a.setCookie(a),
                localStorage.setItem(n, o()({
                    ttl: Date.now() + 6e5,
                    value: e
                }))
            },
            getGrade: function(e) {
                var t = this
                  , n = w.CookieKey.UserGrade
                  , a = w.LocalStorageKey.UserGrade
                  , r = "";
                try {
                    var i = JSON.parse(localStorage.getItem(a)) || {};
                    i && i.value && i.ttl && parseInt(i.ttl, 10) > Date.now() && (r = i.value)
                } catch (e) {}
                var o = parseInt(d.a.getCookieByName(n) || r || t.grade, 10);
                if (o && (t.grade = o),
                !e)
                    return t.grade || y.Grade.Role.BanList;
                if ((t.grade || t.requestGrade) && e(t.grade || y.Grade.Role.BanList),
                !o) {
                    t.requestGrade = !0;
                    var s = "user/is_ab"
                      , c = h.a.getParameter("group_order_id");
                    c && (s += "?group_order_id" + c),
                    m.a.apiRequest("GET", s, null, function(n) {
                        t.updateUserAB(n),
                        t.updateGrade(n.egrp),
                        e(t.grade),
                        t.requestAB = !1
                    }, function() {
                        t.requestAB = !1,
                        e(t.grade)
                    }, !1, !1, !0)
                }
            },
            requestSelfInfo: function(e, t, n) {
                var a = this
                  , r = "user/me?" + h.a.buildQuery(e || {});
                m.a.apiRequest("GET", r, null, function(e) {
                    e.uid && (a.userID = e.uid),
                    null != e.is_ab && a.updateIsAB(e.is_ab),
                    null != e.is_subscribed && d.a.saveToLocalStorage(w.LocalStorageKey.SubscribeStatus, [a.userID, e.is_subscribed ? "1" : "0"].join(":")),
                    null != e.has_app && e.has_app && a.saveMeAppDownload(),
                    d.a.call(t, e)
                }, function(e) {
                    d.a.call(n, e)
                }, !1, !1, !0)
            },
            requestSelfInfoV2: function(e, t, n) {
                var a = this;
                a.commonSelfInfoQuery || (a.commonSelfInfoQuery = a.getCommonSelfInfoQuery(e));
                var r = 0
                  , i = 1
                  , o = 2
                  , s = 3
                  , c = function(e) {
                    d.a.isArray(e) && e.length > 0 && e.forEach(function(e) {
                        d.a.call(e, a.requestSelfInfoData)
                    })
                };
                if (a.containAllSelfInfoQuery(a.commonSelfInfoQuery, e || {})) {
                    var l = a.requestSelfInfoState || r;
                    l === r ? (a.requestSelfInfoState = i,
                    a.requestSelfInfoSuccessCallback = [t],
                    a.requestSelfInfoFailCallback = [n],
                    a.requestSelfInfo(a.commonSelfInfoQuery, function(e) {
                        a.requestSelfInfoState = o,
                        a.requestSelfInfoData = e,
                        c(a.requestSelfInfoSuccessCallback),
                        a.requestSelfInfoSuccessCallback = []
                    }, function(e) {
                        a.requestSelfInfoState = s,
                        a.requestSelfInfoData = e,
                        c(a.requestSelfInfoFailCallback),
                        a.requestSelfInfoFailCallback = []
                    })) : l === i ? (a.requestSelfInfoSuccessCallback.push(t),
                    a.requestSelfInfoFailCallback.push(n)) : l === o ? d.a.call(t, a.requestSelfInfoData) : l === s && d.a.call(n, a.requestSelfInfoData)
                } else
                    a.requestSelfInfo(e, t, n)
            },
            containAllSelfInfoQuery: function(e, t) {
                for (var n in t)
                    if (t.hasOwnProperty(n) && !e.hasOwnProperty(n))
                        return !1;
                return !0
            },
            getCommonSelfInfoQuery: function(e) {
                var t = (navigator.userAgent || navigator.vendor || window.opera || "").match(/Android|webOS|iPhone|iPad|iPod/i)
                  , n = t ? t[0] : null
                  , a = {
                    iPhone: "ios",
                    iPad: "ios",
                    iPod: "ios",
                    Android: "android",
                    default: "unknown"
                }
                  , r = e || {}
                  , i = {
                    check_app_login: 1,
                    check_new_app: 1,
                    check_is_active: "1",
                    check_app_login_contain_mobile: 1,
                    check_is_ten_yuan: "1",
                    platform: a[n] || a.default,
                    contact_url_type: w.ContactURLType.HighPrice,
                    check_weixin_sp: w.ForceContactAppIDs.indexOf(k.AppID.WeChat) >= 0 ? "1" : null,
                    check_sub_content: p.b.isShowSMAlertPlatform() ? "1" : "2",
                    check_user_sharable: 1,
                    get_url: "1"
                }
                  , o = location.pathname.slice(1).split(".html")[0]
                  , s = null;
                0 === o.length || "index" === o ? s = "index" : /^goods\d*/.test(o) && (s = "goods");
                var c = {
                    index: {
                        normal: ["check_app_login", "check_new_app", "check_is_active", "check_app_login_contain_mobile", "platform"],
                        weChatExtra: ["contact_url_type", "check_weixin_sp", "check_sub_content", "check_user_sharable", "get_url"]
                    },
                    goods: {
                        normal: ["check_is_active", "check_app_login"],
                        weChatExtra: ["platform", "get_url", "check_sub_content", "check_new_app", "check_weixin_sp", "check_is_ten_yuan", "check_app_login_contain_mobile", "contact_url_type"]
                    }
                }[s];
                if (c) {
                    var l = c.normal;
                    p.b.isWeChatPlatform() && (l = l.concat(c.weChatExtra)),
                    l.forEach(function(e) {
                        r[e] = i[e]
                    })
                }
                return r
            },
            requestActiveInfo: function(e) {
                var t = this;
                return new r.a(function(e, n) {
                    m.a.apiRequest("GET", "api/apollo/v3/user/active", null, function(n) {
                        n.uid && (t.userID = n.uid),
                        e(n)
                    }, function(e) {
                        n(e)
                    })
                }
                )
            },
            isSubscribed: function() {
                var e = (localStorage.getItem(w.LocalStorageKey.SubscribeStatus) || "").split(":");
                return parseInt(e[0], 10) !== this.userID ? null : "0" !== e[1] && ("1" === e[1] || null)
            },
            getPaymentAppID: function(e) {
                return e === w.PaymentType.WeChat ? p.b.isNativePlatform() || p.b.isWeChatPlatform() ? k.AppID.WeChat : k.AppID.WeChatH5Pay : e === w.PaymentType.AliPay ? p.b.isNativePlatform() ? k.AppID.AliPay : k.AppID.AliPayWeb : e === w.PaymentType.QQPay ? p.b.isNativePlatform() ? k.AppID.QQ : k.AppID.QQPublicPayment || k.AppID.QQPublic : e === w.PaymentType.ApplePay ? k.AppID.ApplePay : e === w.PaymentType.AliPayDirectDebit ? k.AppID.AliPayDirectDebit : e === w.PaymentType.HBInstallmentPay ? k.AppID.HBInstallmentPay : k.AppID.WeChat
            },
            subscriberTrack: function(e, t, n) {
                var a = JSON.parse(o()(e)) || {}
                  , r = I.getExtendTransferParameters(!0);
                a.extra = d.a.extend(a.extra, r),
                m.a.apiRequest("POST", "subscriber/track", a, function(e) {
                    t && t(e)
                }, function(e) {
                    n && n(e)
                }, !1, !1, !0)
            },
            getSceneMap: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []
                  , t = arguments[1];
                return new r.a(function(n, a) {
                    m.a.apiRequest("POST", "api/flow/ab/scene", {
                        busi_name: t,
                        scene_ids: e
                    }, function(e) {
                        n(e.ab_map ? e.ab_map : {})
                    }, function(e) {
                        a(e)
                    }, !1, !1, !0)
                }
                )
            }
        };
        t.a = T
    },
    pTOB: function(e, t, n) {
        "use strict";
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("gDS+")
          , o = n.n(i)
          , s = n("EJiy")
          , c = n.n(s);
        function l(e) {
            return function(e) {
                return function(t) {
                    return (void 0 === t ? "undefined" : c()(t)) === e
                }
            }("string")(e)
        }
        function u(e, t) {
            if (!l(e))
                return t;
            var n = void 0;
            try {
                n = JSON.parse(e) || t
            } catch (e) {
                n = t
            }
            return n
        }
        var p = n("Yz+Y")
          , d = n.n(p);
        function h(e, t) {
            return l(e) || function(e) {
                return e instanceof Array
            }(e) ? e.indexOf(t) >= 0 : !!function(e) {
                if ("object" !== (void 0 === e ? "undefined" : c()(e)) || null === e)
                    return !1;
                for (var t = e; null !== d()(t); )
                    t = d()(t);
                return d()(e) === t
            }(e) && r()(e).indexOf(t) >= 0
        }
        n.d(t, "a", function() {
            return m
        }),
        n.d(t, "b", function() {
            return g
        });
        var f = "request_blocker";
        function m(e) {
            var t = e.uri
              , n = void 0 === t ? "" : t
              , a = e.time
              , r = void 0 === a ? 0 : a;
            if (l(n) && function(e) {
                return +e == e
            }(r)) {
                var i = u(localStorage.getItem(f)) || {}
                  , s = (Date.now() / 1e3 | 0) + r;
                i[n] = s,
                localStorage.setItem(f, o()(i))
            }
        }
        function g(e) {
            var t = e.url
              , n = void 0;
            if (h(t, "//")) {
                var a = document.createElement("a");
                a.href = t,
                n = a.pathname
            } else {
                var i = t.split("?");
                n = "/" + i[0]
            }
            var s = u(localStorage.getItem(f)) || {}
              , c = !1
              , l = {}
              , p = Date.now() / 1e3 | 0;
            return r()(s).forEach(function(e) {
                var t = s[e];
                p > t || (function(e) {
                    var t = e.indexOf("{")
                      , n = e.indexOf("}");
                    return n > t && t >= 0 && n >= 0 ? new RegExp(e) : new RegExp("^" + e + "$")
                }(e).test(n) && (c = !0),
                l[e] = t)
            }),
            localStorage.setItem(f, o()(l)),
            c
        }
    },
    pY4A: function(e, t, n) {},
    pfHJ: function(e, t, n) {
        "use strict";
        n.r(t);
        var a = n("Yz+Y")
          , r = n.n(a)
          , i = n("iCc5")
          , o = n.n(i)
          , s = n("V7oC")
          , c = n.n(s)
          , l = n("FYw3")
          , u = n.n(l)
          , p = n("mRg0")
          , d = n.n(p)
          , h = n("q1tI")
          , f = n.n(h)
          , m = function(e) {
            function t(e) {
                return o()(this, t),
                u()(this, (t.__proto__ || r()(t)).call(this, e))
            }
            return d()(t, e),
            c()(t, [{
                key: "render",
                value: function() {
                    var e, t = this;
                    this.props.title && (e = f.a.createElement("p", {
                        className: "title"
                    }, this.props.title));
                    var n = [];
                    return this.props.desc && this.props.desc.forEach(function(e, t) {
                        n.push(f.a.createElement("p", {
                            className: "desc",
                            key: t
                        }, e))
                    }),
                    f.a.createElement("div", {
                        style: {
                            display: this.state.display
                        },
                        className: "bg-fill"
                    }, f.a.createElement("div", {
                        id: "fc-link"
                    }, f.a.createElement("div", {
                        className: "fc-link-detail"
                    }, e, n, f.a.createElement("div", {
                        className: "confirm-button",
                        onClick: function(e) {
                            t.clickConfirm(e)
                        }
                    }, f.a.createElement("span", null, this.props.confirm))), f.a.createElement("div", {
                        className: "fc-padding-bottom"
                    })))
                }
            }]),
            t
        }(n("+zrp").a);
        m.defaultProps = {
            title: "请先关注拼多多，以便通知发货",
            desc: ["在新页面点击关注按钮或者点击拼多多图", "标，即可关注"],
            confirm: "去关注",
            notHide: !0
        },
        t.default = m
    },
    q0Ap: function(e, t, n) {},
    qAYV: function(e, t, n) {
        "use strict";
        var a = n("sk9p")
          , r = n.n(a)
          , i = n("q1tI")
          , o = n.n(i)
          , s = n("i8i4")
          , c = n.n(s)
          , l = n("17x9")
          , u = n.n(l)
          , p = n("KoDT")
          , d = n("h3qu")
          , h = n("DzJC")
          , f = n.n(h)
          , m = void 0;
        function g(e) {
            e.stopPropagation(),
            e.preventDefault()
        }
        var _ = 200;
        function v(e) {
            var t = Object(i.useState)(!1)
              , n = r()(t, 2)
              , a = n[0]
              , s = n[1]
              , c = Object(i.useRef)();
            Object(i.useEffect)(function() {
                if (m || (m = Object(p.a)()),
                m && m.system === d.b.Android) {
                    var t = e.interval || _
                      , n = t / 2
                      , a = f()(function() {
                        s(!0),
                        clearTimeout(c.current),
                        c.current = setTimeout(function() {
                            s(!1)
                        }, t)
                    }, n);
                    return window.addEventListener("scroll", a),
                    function() {
                        window.removeEventListener("scroll", a)
                    }
                }
            }, [e.interval]);
            return o.a.createElement("div", {
                style: a ? {} : {
                    display: "none"
                }
            }, o.a.createElement("div", {
                style: {
                    opacity: 0,
                    height: "100%",
                    width: "100%",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    zIndex: 999
                },
                onClick: g
            }))
        }
        v.propTypes = {
            interval: u.a.number
        };
        var S = !1;
        v.initGlobal = function() {
            if (!S) {
                S = !0;
                var e = document.createElement("div");
                return document.body.appendChild(e),
                c.a.render(o.a.createElement(v, null), e)
            }
        }
        ,
        t.a = v
    },
    qiMe: function(e, t, n) {
        "use strict";
        var a = n("4d7F")
          , r = n.n(a)
          , i = n("EJiy")
          , o = n.n(i)
          , s = n("gDS+")
          , c = n.n(s)
          , l = n("3OdE")
          , u = n("xnWZ")
          , p = n("SJUw")
          , d = n.n(p)
          , h = n("IgcI")
          , f = n("Fcpp")
          , m = n("ii9O")
          , g = n("/O6k")
          , _ = n("EhKJ")
          , v = n("ouH+")
          , S = n("b5fu")
          , y = {
            ON_FOREGROUND: "pdd_on_foreground",
            ON_BACKGROUND: "pdd_on_background"
        }
          , A = l.a.constant
          , E = function() {}
          , C = {
            meta: null,
            pddEvent: y,
            init: function(e) {
                this.meta = e
            },
            getAppBuild: function() {
                var e = S.a.getValueFromUserAgent("phh_" + u.b.Current + "_build/");
                return null === e && (e = ""),
                e
            },
            isCurrentVersionInReview: function() {
                if (!this.meta)
                    return !1;
                var e = u.b.getAppVersion()
                  , t = this.meta.in_review_version;
                return u.b.Current == u.b.IOS && 0 == this.compareVersion(e, t)
            },
            getMinimumSupportedVersion: function(e) {
                if (!this.meta)
                    throw new Error("You need init appUtil before using method in it");
                return this.meta.cur_version
            },
            getHybridPackVersion: function(e) {
                if (e = e || "pdd_web_version",
                this.meta && this.meta[e]) {
                    var t = e.split("_");
                    return t.pop(),
                    [t = t.join("_"), this.meta[e]].join("_")
                }
                return null
            },
            compareVersion: function(e, t) {
                for (var n = function(e) {
                    var t = [];
                    return null == e || e.length <= 0 ? t : (e.split(".").forEach(function(e) {
                        t.push(parseInt(e))
                    }),
                    t)
                }, a = n(e), r = n(t), i = Math.max(a.length, r.length), o = 0; o < i; ++o) {
                    var s = parseInt(a[o] || "0")
                      , c = parseInt(r[o] || "0");
                    if (s != c)
                        return s - c
                }
                return 0
            },
            getPasteboard: function(e) {
                d.a.callNative("JSStorage", "getPasteboard", null, function(t) {
                    S.a.call(e, t)
                }, function() {
                    S.a.call(e)
                })
            },
            setPasteboard: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E;
                d.a.callNative("JSStorage", "setPasteboard", {
                    text: e
                }, t, n)
            },
            setPasteboardKL: function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
                  , a = u.b.getAppVersion()
                  , r = this.compareVersion(a, "4.53.0") < 0 ? "JSStorage" : "JSCipher";
                d.a.callNative(r, "setPasteboard", {
                    text: e
                }, t, n)
            },
            showSharePage: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
                  , a = u.b.getAppVersion();
                if (this.compareVersion(a, "4.52.0") < 0)
                    return n();
                d.a.callNative("AMShare", "showSharePage", e, t, n)
            },
            vibrateShort: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.29.0") < 0)
                    return t();
                d.a.callNative("AMDevice", "vibrateShort", null, e, t)
            },
            vibrateLong: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.29.0") < 0)
                    return t();
                d.a.callNative("AMDevice", "vibrateLong", null, e, t)
            },
            disableSwipeBack: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.30.0") < 0)
                    return t();
                d.a.callNative("JSUIControl", "disableSwipeBack", null, e, t)
            },
            enableSwipeBack: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.30.0") < 0)
                    return t();
                d.a.callNative("JSUIControl", "enableSwipeBack", null, e, t)
            },
            getLatestCoupon: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.31.0") < 0)
                    return t();
                d.a.callNative("PDDCouponStateService", "getLatestCoupon", null, e, t)
            },
            updateDDJBParams: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
                  , a = u.b.getAppVersion();
                if (this.compareVersion(a, "4.47.0") < 0)
                    return n();
                d.a.callNative("PDDGoodsDetailConfig", "updateDDJBParams", e, t, n)
            },
            getDDJBParams: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
                  , a = u.b.getAppVersion();
                if (this.compareVersion(a, "4.47.0") < 0)
                    return n();
                d.a.callNative("PDDGoodsDetailConfig", "getDDJBParams", e, t, n)
            },
            getBatteryInfo: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.48.0") < 0)
                    return t();
                d.a.callNative("AMDevice", "getBatteryInfo", null, e, t)
            },
            venderAppIds: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
                  , a = u.b.getAppVersion();
                if (this.compareVersion(a, "4.49.0") < 0)
                    return n();
                d.a.callNative("AMShare", "venderAppIds", e, t, n)
            },
            getSourceApplication: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.52.0") < 0)
                    return t();
                d.a.callNative("PDDLaunchInfo", "getSourceApplication", null, e, t)
            },
            showKeyboard: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : E
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
                  , n = u.b.getAppVersion();
                if (this.compareVersion(n, "4.56.0") < 0)
                    return t();
                d.a.callNative("JSKeyboard", "showKeyboard", null, e, t)
            },
            focusAndShowKeyboard: function(e) {
                var t = e.domObj
                  , n = e.onSuccess
                  , a = void 0 === n ? E : n
                  , r = e.onError
                  , i = void 0 === r ? E : r;
                if (!t || "function" != typeof t.focus)
                    return i();
                t.focus(),
                u.b.Current === u.b.Android && this.showKeyboard(a, i)
            }
        }
          , b = function(e, t) {
            var n = {}
              , a = function() {
                var t = 0
                  , a = function() {
                    h.default.showToast("您的专享码有误！")
                }
                  , r = function() {
                    if (0 !== t) {
                        f.a.trackingRecord({
                            event: "app_group_code",
                            detail: "forward_" + t
                        });
                        var e = m.a.GroupUrl + "?is_group_app=1&group_order_id=" + t;
                        m.a.forward(e)
                    } else
                        a()
                };
                if (4 !== e.length && 5 !== e.length)
                    return t = function() {
                        var t = parseInt(e, 16).toString();
                        if (15 !== t.length)
                            return 0;
                        var n = parseInt(t.substring(0, 6), 10);
                        return n < 160119 || n > 160123 ? 0 : parseInt(t.substring(6, 11), 10) > 86400 ? 0 : t
                    }(),
                    void r();
                g.a.apiRequest("GET", "group_order/app/code?group_id=" + n.GroupID + "&invite_code=" + e + "&src=board", null, function(e) {
                    t = e.group_order_id || 0,
                    r()
                }, function() {
                    a()
                }, !0, !1, !0)
            };
            g.a.apiRequest("GET", "mobile_app_groups", null, function(e) {
                var r = (e.mobile_app_groups || [])[0];
                if (r) {
                    var i = parseInt((new Date).getTime() / 1e3, 10);
                    (n = {
                        IsStart: i >= r.start_time && i <= r.end_time,
                        GoodsID: r.goods_id,
                        GroupID: r.group_id,
                        GoodsImg: r.thumb_url,
                        GoodsName: r.goods_name || "APP专享团"
                    }).IsStart && h.default.showJSAlert(A.AlertType.Confirm.ConfirmAppGroup, a, null, null, {
                        imgUrl: n.GoodsImg,
                        descData: n.GoodsName,
                        showCallback: t
                    })
                }
            })
        };
        C.joinAppGroup = b;
        var I = function() {
            u.b.isNativeIndexVersion || C.isCurrentVersionInReview() || C.getPasteboard(function(e) {
                var t = (e = e || {}).text || "";
                if (t.length > 0) {
                    var n = function(e) {
                        return (e = (e || "").trim()).match(/^[a-z0-9]{4,5}$/) ? e : null
                    }(t);
                    n && (f.a.trackingRecord({
                        event: "app_group_code",
                        detail: "show_" + n
                    }),
                    b(n, function() {
                        C.setPasteboard("")
                    }))
                }
            })
        }
          , T = function(e) {
            e = e || A.AlertType.Confirm.ConfirmAppUpdate;
            var t = {
                clickBgDisabled: !0,
                showCallback: function() {
                    e === A.AlertType.Confirm.ConfirmAppUpdate && function(e, t, n) {
                        d.a.callNative("JSStorage", "set", {
                            key: e,
                            value: c()(t)
                        }, function() {
                            S.a.call(n)
                        })
                    }(A.NativeStorageKey.CheckUpdateTime, (new Date).getDate().toString())
                }
            }
              , n = function() {
                u.b.isModuleVersion && d.a.callNative("AMNavigator", "dismissMask"),
                e === A.AlertType.Confirm.ConfirmAppUpdate && setTimeout(I, 500)
            }
              , a = function() {
                var e = C.getAppVersion();
                if (u.b.Current === u.b.Android) {
                    var t = {
                        type: 0,
                        content: A.AppDownloadUrl.Android
                    };
                    C.compareVersion(e, "1.2.2") > 0 ? d.a.callNative("AMLinking", "openURL", t) : C.compareVersion(e, "1.0.2") > 0 ? d.a.callNative("JSBrowser", "openUrl", t) : m.a.forward(A.AppDownloadUrl.Default)
                } else if (u.b.Current === u.b.IOS)
                    if (C.compareVersion(e, "2.0.5") > 0)
                        d.a.callNative("AMLinking", "openURL", {
                            url: A.AppDownloadUrl.IOS
                        });
                    else {
                        var a = document.createElement("meta");
                        a.httpEquiv = "Refresh",
                        a.content = "0;URL=" + A.AppDownloadUrl.IOS,
                        document.head.appendChild(a)
                    }
                else
                    m.a.forward(A.AppDownloadUrl.Default);
                n()
            }
              , r = function() {
                e === A.AlertType.Confirm.ConfirmJSPhotoAppUpdate ? (f.a.trackingRecord({
                    event: "confirm_jsphoto",
                    action: "show"
                }),
                h.default.showConfirm("上传凭证需要下载新版本才能支持，为保障您的售后权益，请先下载最新版本", function() {
                    f.a.trackingRecord({
                        event: "confirm_jsphoto",
                        action: "download"
                    }),
                    a()
                }, function() {
                    f.a.trackingRecord({
                        event: "confirm_jsphoto",
                        action: "cancel"
                    })
                }, "点击下载", "放弃更新", "温馨提示")) : h.default.showJSAlert(e, a, n, null, t)
            };
            u.b.isNativeIndexVersion && u.b.isNativeUpdateVersion ? d.a.callNative("WebScene", "getExtra", null, function(e) {
                r()
            }, function() {
                r()
            }) : r()
        };
        C.setRightBarButtons = function(e) {
            u.b.isNativePlatform() && u.b.isModuleVersion && (e = e || {
                buttons: [{
                    icon: 1,
                    action: "Navigation.reload()"
                }, {
                    icon: 2,
                    action: "Share.show()"
                }]
            },
            d.a.callNative("JSUIControl", "setRightBarButtons", e))
        }
        ,
        C.loadAccessToken = function(e) {
            var t = function(t) {
                var n = (t = t || {}).value || "null";
                "null" !== n && 0 !== n.length || (n = null),
                v.a.setAccessToken(n),
                S.a.call(e)
            };
            u.b.isNativeLoginVersion ? d.a.callNative("AMUser", "getAccessToken", null, function(e) {
                t({
                    value: (e = e || {}).access_token
                })
            }, function() {
                t()
            }) : d.a.callNative("JSStorage", "getSecure", {
                key: "__ACCESS_TOKEN__"
            }, function(e) {
                t(e)
            }, function() {
                t()
            })
        }
        ,
        C.loadUserInfo = function(e) {
            var t = function(t) {
                var n = (t = t || {}).access_token || "null";
                "null" !== n && 0 !== n.length || (n = null);
                var a = parseInt(t.user_id, 10) || 0;
                n === v.a.getAccessToken() && a === v.a.userID || v.a.clearUserStorage(),
                v.a.setAccessToken(n),
                v.a.userID = a,
                t.uin && (v.a.userUIN = t.uin),
                t.type && v.a.setAppLoginType(t.type),
                S.a.call(e)
            };
            u.b.isNativeLoginVersion ? d.a.callNative("AMUser", "info", null, function(e) {
                t(e)
            }, function() {
                C.loadAccessToken(e)
            }) : d.a.callNative("JSStorage", "getSecure", {
                key: "__ACCESS_TOKEN__"
            }, function(e) {
                t({
                    access_token: e.value
                })
            }, function() {
                S.a.call(e)
            })
        }
        ,
        C.registerSceneNotification = function(e) {
            var t = this
              , n = function() {
                t.checkAndShowAppUpdate({
                    checkPasteboard: !0
                })
            }
              , a = _.a.register("onApplicationResume", n);
            for (var r in e = e || {},
            _.a.register("onSceneLeave", function() {
                _.a.unregister(a);
                var t = document.createEvent("CustomEvent");
                t.initCustomEvent(y.ON_BACKGROUND, !1, !0, {}),
                window.dispatchEvent(t),
                S.a.call(e.onSceneLeave)
            }),
            _.a.register("onSceneReturn", function(t) {
                a = _.a.register("onApplicationResume", n),
                S.a.call(e.onSceneReturn, t);
                var r = document.createEvent("CustomEvent");
                r.initCustomEvent(y.ON_FOREGROUND, !1, !0, {
                    payload: t
                }),
                window.dispatchEvent(r)
            }),
            e)
                if (r && e.hasOwnProperty(r) && -1 === ["onSceneLeave", "onSceneReturn"].indexOf(r)) {
                    var i = e[r];
                    _.a.register(r, i)
                }
        }
        ,
        C.setupPullReload = function(e) {
            d.a.callNative("JSUIControl", e ? "disablePullReload" : "enablePullReload")
        }
        ,
        C.setHeaderRefresh = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : E
              , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : E
              , a = u.b.getAppVersion();
            if (this.compareVersion(a, u.b.Current === u.b.IOS ? "4.56.0" : "4.64.0") < 0)
                return n();
            d.a.callNative("JSUIControl", "setHeaderRefresh", e, t, n)
        }
        ,
        C.checkNativeFriendsEnable = function(e, t) {
            d.a.check("PDDABTest", "isFriendFeatureEnable", function(n) {
                n ? d.a.callNative("PDDABTest", "isFriendFeatureEnable", null, e, t) : t && t()
            }, function() {
                t && t()
            })
        }
        ,
        C.checkNativeTimelineEnable = function(e, t) {
            d.a.check("PDDABTest", "isTimelineFeatureEnable", function(n) {
                n ? d.a.callNative("PDDABTest", "isTimelineFeatureEnable", null, e, t) : t && t()
            }, function() {
                t && t()
            })
        }
        ,
        C.registerFriendsGrayChange = function(e) {
            _.a.register("PDDUpdateFriendFeaturesNotification", function(t) {
                t && t.is_enabled && e && e()
            })
        }
        ,
        C.sendSharedNotification = function(e, t) {
            _.a.send("PDDSentFriendGroupCardMessagesNotification", e, t, t)
        }
        ,
        C.checkAudioEnabled = function(e, t) {
            d.a.callNative("PDDAudio", "check", null, function(t) {
                e && S.a.call(e, t)
            }, function(e) {
                t && S.a.call(t, e)
            })
        }
        ,
        C.enableAudio = function(e, t) {
            d.a.callNative("PDDAudio", "enable", null, function(t) {
                e && S.a.call(e, t)
            }, function(e) {
                t && S.a.call(t, e)
            })
        }
        ,
        C.playAudio = function(e, t, n) {
            d.a.callNative("PDDAudio", "play", e, function(e) {
                t && S.a.call(t, e)
            }, function(e) {
                n && S.a.call(n, e)
            })
        }
        ,
        C.stopAudio = function(e, t) {
            d.a.callNative("PDDAudio", "stop", null, function(t) {
                e && S.a.call(e, t)
            }, function(e) {
                t && S.a.call(t, e)
            })
        }
        ,
        C.preloadAudio = function(e, t, n) {
            d.a.callNative("PDDAudio", "preload", e, function(e) {
                t && S.a.call(t, e)
            }, function(e) {
                n && S.a.call(n, e)
            })
        }
        ,
        C.startRecord = function(e, t, n) {
            d.a.callNative("PDDAudio", "record", e, function(e) {
                t && S.a.call(t, e)
            }, function(e) {
                n && S.a.call(n, e)
            })
        }
        ,
        C.stopRecord = function(e, t) {
            d.a.callNative("PDDAudio", "stopRecord", null, function(t) {
                e && S.a.call(e, t)
            }, function(e) {
                t && S.a.call(t, e)
            })
        }
        ,
        C.uploadAudio = function(e, t, n) {
            d.a.callNative("PDDAudio", "upload", e, function(e) {
                t && S.a.call(t, e)
            }, function(e) {
                n && S.a.call(n, e)
            })
        }
        ,
        C.checkAndShowAppUpdate = function(e) {
            if (e = e || {},
            u.b.isNativeUpdateVersion)
                return S.a.call(e.callback, !1),
                void (e.checkPasteboard && I());
            if (!function() {
                if (u.b.isNativeUpdateVersion)
                    return !1;
                var e = C.getMinimumSupportedVersion()
                  , t = u.b.getAppVersion();
                return C.compareVersion(t, e) < 0
            }())
                return S.a.call(e.callback, !1),
                void (e.checkPasteboard && I());
            var t = (new Date).getDate().toString();
            !function(e, t, n) {
                var a = function(e) {
                    var a = n;
                    if (void 0 !== (e = e || {}).value)
                        try {
                            a = JSON.parse(e.value)
                        } catch (e) {}
                    S.a.call(t, a)
                };
                d.a.callNative("JSStorage", "get", {
                    key: e
                }, function(e) {
                    a(e)
                }, function() {
                    a()
                })
            }(A.NativeStorageKey.CheckUpdateTime, function(n) {
                var a = n !== t;
                a && T(),
                S.a.call(e.callback, a),
                !a && e.checkPasteboard && I()
            }, "")
        }
        ,
        C.showJSPhotoAppUpdate = function() {
            T(A.AlertType.Confirm.ConfirmJSPhotoAppUpdate)
        }
        ,
        C.showAppUpdate = function() {
            T()
        }
        ,
        C.checkNotifyFromNative = function(e, t) {
            d.a.callNative("AMUserNotification", "checkNotify", {}, function(t) {
                S.a.call(e, t)
            }, function(e, n) {
                S.a.call(t, e, n)
            })
        }
        ,
        C.enableNotifyFromNative = function(e, t) {
            d.a.callNative("AMUserNotification", "enableNotify", {}, function(t) {
                S.a.call(e, t)
            }, function(e, n) {
                S.a.call(t, e, n)
            })
        }
        ,
        C.checkNativeABTest = function(e, t, n) {
            function a(e) {
                t && t(!!e.is_enabled)
            }
            function r() {
                n && n()
            }
            d.a.check("PDDABTest", "check", function(t) {
                t ? d.a.callNative("PDDABTest", "check", e, a, r) : n && n()
            }, function() {
                n && n()
            }),
            e = "object" !== (void 0 === e ? "undefined" : o()(e)) || null === e ? {
                name: e
            } : e
        }
        ,
        C.updatePageContext = function(e) {
            d.a.callNative("AMNavigator", "pageContext", null, e)
        }
        ,
        C.updateReferPageContext = function(e, t) {
            d.a.callNative("AMNavigator", "referPageContext", null, e, t)
        }
        ,
        C.setPageContextForNative = function(e) {
            d.a.callNative("AMNavigator", "setPageContext", e, function() {})
        }
        ,
        C.addPageContextForNative = function(e) {
            d.a.callNative("AMNavigator", "addPageContext", e, function() {})
        }
        ,
        C.selectContact = function(e) {
            u.b.isNativeContactVersion ? d.a.callNative(u.b.isNativeNewContactVersion ? "PDDContacts" : "AMContacts", "selectContact", null, function(t) {
                e && e(t)
            }, function() {
                e && e({})
            }) : e && e({})
        }
        ,
        C.checkContactsAuthority = function(e) {
            u.b.isNativeContactAuthorityVersion ? d.a.callNative("PDDContacts", "check", null, function(t) {
                e && e(t)
            }, function() {
                e && e()
            }) : e && e()
        }
        ,
        C.searchContactsByMobiles = function(e, t) {
            u.b.isNativeContactVersion ? d.a.callNative(u.b.isNativeNewContactVersion ? "PDDContacts" : "AMContacts", "searchContacts", {
                mobiles: e || []
            }, function(e) {
                t && t(e)
            }, function() {
                t && t()
            }) : t && t()
        }
        ,
        C.canRenderInMask = function() {
            return new r.a(function(e, t) {
                u.b.isModuleVersion && u.b.Current === u.b.IOS ? d.a.check("AMNavigator", "mask", function(t) {
                    e(!!t)
                }) : e(!1)
            }
            )
        }
        ,
        C.setBackButton = function(e, t, n) {
            d.a.callNative("JSUIControl", "setBackButton", e, t, n)
        }
        ,
        C.checkPDDTester = function(e, t, n) {
            var a = {
                name: e || ""
            };
            d.a.callNative("PDDABTest", "check", a, t, n)
        }
        ,
        C.openDirectPay = function(e, t, n, a) {
            var r = {
                type: e,
                params: {
                    sign_url: t
                }
            };
            d.a.callNative("AMAgreement", "sign", r, n, a)
        }
        ;
        C.orderStatusChange = function(e, t) {
            _.a.send("OrderStatusChangedNotification", e, t, t)
        }
        ;
        C.cardStatusChange = function(e, t) {
            _.a.send("PDDCardStatusChangeNotification", e, t, t)
        }
        ;
        C.cardBrandCouponPageReady = function(e, t) {
            _.a.send("PDDCardBrandCouponPageReady", e, t, t)
        }
        ,
        C.onWebMounted = function() {
            var e = u.b.getAppVersion();
            S.a.compareVersion(e, "4.27.0") >= 0 && d.a.callNative("WebScene", "onWebMounted")
        }
        ;
        var w = {};
        w = C;
        t.a = w
    },
    rIj9: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return a
        });
        var a = n("1X4t").a
    },
    rvpN: function(e, t, n) {
        "use strict";
        function a(e) {
            return null == e
        }
        n.d(t, "a", function() {
            return a
        })
    },
    s1mm: function(e, t, n) {
        "use strict";
        var a = n("3OdE")
          , r = n("IgcI")
          , i = n("Fcpp")
          , o = a.a.error;
        t.a = function(e, t) {
            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (e == o.AuthenticationFailed.code)
                i.a.trackingRecord(n);
            else if (e == o.APIServiceBusy.code) {
                var a = null;
                null != t && (a = t.error_sec),
                a = null == a ? 60 : parseInt(a, 10),
                r.default.delayLoad(a)
            } else
                r.default.showToast(o.getMsgFromCode(e))
        }
    },
    tPwT: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return c
        });
        var a = n("i8i4")
          , r = n.n(a)
          , i = n("SJUw")
          , o = n.n(i)
          , s = n("19Zw");
        function c() {
            Object(s.b)() ? o.a.callNative("JSUIControl", "hideLoading") : r.a.unmountComponentAtNode(Object(s.a)())
        }
    },
    tWR7: function(e, t, n) {
        "use strict";
        var a = n("gDS+")
          , r = n.n(a)
          , i = n("xnWZ")
          , o = {
            isAbsoluteUrl: function(e) {
                return /^http[s]?:\/\//i.test(e)
            },
            getRelativeUrl: function(e) {
                if ("undefined" != typeof window) {
                    e = e || window.location.href;
                    var t = document.createElement("a");
                    t.href = e;
                    var n = t.href
                      , a = n.match(/\w\/.*/);
                    return a ? n.substring(a.index + 1) : t.pathname + t.search + t.hash
                }
            },
            getParameters: function() {
                var e = this.pageParseQuery();
                return JSON.parse(r()(e))
            },
            getParameter: function(e) {
                var t = this.pageParseQuery();
                return t ? t[e] : null
            },
            parseQuery: function(e) {
                if (null == e || e.length <= 0)
                    return {};
                "?" == e[0] && (e = e.substring(1));
                for (var t = {}, n = e.split("&"), a = 0; a < n.length; ++a) {
                    var r = n[a].split("=");
                    if (null != r[0] && r[0].length > 0) {
                        var i = r[1] || "";
                        t[decodeURIComponent(r[0])] = decodeURIComponent(i)
                    }
                }
                return t
            },
            pageParseQuery: function() {
                return this.parseQuery(window.location.search)
            },
            buildQuery: function() {
                for (var e = {}, t = 0; t < arguments.length; ++t) {
                    var n = arguments[t];
                    for (var a in n) {
                        var r = n[a];
                        null != a && null != r && (e[encodeURIComponent(a)] = encodeURIComponent(r))
                    }
                }
                var i = "";
                for (var a in e)
                    i.length > 0 && (i += "&"),
                    i += a + "=" + e[a];
                return i
            },
            buildURL: function(e, t, n) {
                if (!document)
                    return !1;
                var a = document.createElement("a");
                if (a.href = t || location.href,
                null != n) {
                    var r = a;
                    (a = document.createElement("a")).href = n,
                    r.pathname.length > 0 && (a.pathname = r.pathname,
                    i.b.isModuleVersion && ["http:", "https:"].indexOf(location.protocol) < 0 && (a.pathname = this.fullURL(r.pathname))),
                    r.search.length > 0 && (a.search = r.search),
                    r.hash.length > 0 && (a.hash = r.hash)
                }
                var o = this.parseQuery(a.search);
                for (var s in e) {
                    var c = e[s];
                    null == c ? delete o[s] : o[s] = c
                }
                var l = this.buildQuery(o);
                return l.length > 0 ? a.search = "?" + l : a.search = "",
                a.href
            },
            fullURL: function(e) {
                if (!document)
                    return !1;
                if (i.b.isModuleVersion && ["http:", "https:"].indexOf(location.protocol) < 0) {
                    for (var t = (e = e || location.href).indexOf(".html"); t >= 0 && "/" != e.substr(t, 1); )
                        t--;
                    return e.substring(t + ("/" == e.substr(t, 1) ? 1 : 0))
                }
                var n = document.createElement("a");
                return n.href = e,
                n.href
            },
            addTimeStampForUrl: function(e) {
                var t = {
                    ts: (new Date).getTime()
                };
                return this.buildURL(t, e)
            },
            httpsSafe: function(e) {
                if (!e)
                    return e;
                var t = !1;
                return t = !(location || {}).href.match(/^https?:/),
                e.replace(/^https?:\/\//, t ? "http://" : "//")
            },
            linking: function(e) {
                if (!document)
                    return !1;
                if (e) {
                    var t = "id" + (Math.random() + "").substr(2)
                      , n = document.createElement("a");
                    n.setAttribute("id", t),
                    n.setAttribute("href", e),
                    n.setAttribute("style", "display:none;"),
                    n.setAttribute("height", "0px"),
                    n.setAttribute("width", "0px"),
                    document.body.appendChild(n);
                    var a = document.getElementById(t);
                    a && a.click ? a.click() : null != n && n.click(),
                    n.parentNode.removeChild(n)
                }
            }
        };
        t.a = o
    },
    tf5S: function(e, t) {
        e.exports = '<div id="pin-spinner" class="pin-spinner">\n    <div class="pin-spinner-container pin-spinner-container1">\n        <div class="pin-spinner-circle1"></div>\n        <div class="pin-spinner-circle2"></div>\n        <div class="pin-spinner-circle3"></div>\n        <div class="pin-spinner-circle4"></div>\n    </div>\n    <div class="pin-spinner-container pin-spinner-container2">\n        <div class="pin-spinner-circle1"></div>\n        <div class="pin-spinner-circle2"></div>\n        <div class="pin-spinner-circle3"></div>\n        <div class="pin-spinner-circle4"></div>\n    </div>\n    <div class="pin-spinner-container pin-spinner-container3">\n        <div class="pin-spinner-circle1"></div>\n        <div class="pin-spinner-circle2"></div>\n        <div class="pin-spinner-circle3"></div>\n        <div class="pin-spinner-circle4"></div>\n    </div>\n</div>\n'
    },
    "u/J7": function(e, t, n) {
        "use strict";
        n.r(t);
        var a, r, i = n("EJiy"), o = n.n(i), s = function(e) {
            m && e && (m.push(e),
            m.push(e.style.overflow),
            e.style.overflow = "hidden",
            e.scrollYMax = e.scrollHeight - e.offsetHeight)
        }, c = function(e, t, n) {
            var a = e.scrollHeight - e.offsetHeight
              , r = Math.round(e.scrollTop - n);
            return r < 0 ? r = 0 : r > a && (r = a),
            r != e.scrollTop && (e.scrollTop = r,
            !0)
        }, l = function(e) {
            e.preventDefault && e.preventDefault(),
            e.returnValue = !1
        }, u = function(e) {
            var t = 0;
            if (e && e.changedTouches && e.changedTouches.length) {
                if ("touchstart" == e.type) {
                    if (e.touches && -1 != f) {
                        for (var n = !1, i = 0; i < e.touches.length; i++)
                            if (f == e.touches[i].identifier) {
                                n = !0;
                                break
                            }
                        n || (f = -1)
                    }
                    if (-1 != f)
                        return void l(e);
                    var o = Date.now();
                    if (o - g < 500 && _ == e.target)
                        return void l(e);
                    g = o,
                    _ = e.target,
                    f = e.changedTouches[0].identifier,
                    a = e.changedTouches[0].screenX,
                    r = e.changedTouches[0].screenY
                } else if ("touchmove" == e.type) {
                    if (f != e.changedTouches[0].identifier)
                        return void l(e);
                    var s = e.changedTouches[0].screenX
                      , u = e.changedTouches[0].screenY;
                    s - a,
                    t = u - r,
                    a = s,
                    r = u
                } else if ("touchend" == e.type) {
                    if (f != e.changedTouches[0].identifier)
                        return void l(e);
                    f = -1,
                    a = -1,
                    r = -1
                }
                return "touchmove" == e.type ? (function(e, t, n) {
                    if (h && h.length && e)
                        for (; e; ) {
                            if (e.id && -1 != h.indexOf(e.id))
                                return c(e, 0, n);
                            e = e.parentNode
                        }
                }(e.target, 0, t),
                l(e),
                !1) : void 0
            }
            l(e)
        }, p = function e(t) {
            if (h && t)
                if ("string" == typeof t)
                    h.push(t),
                    s(document.getElementById(t));
                else if ("object" === (void 0 === t ? "undefined" : o()(t))) {
                    if (function(e) {
                        return "function" == typeof Array.isArray ? Array.isArray(e) : "[object Array]" === Object.prototype.toString.call(e)
                    }(t))
                        for (var n = 0; n < t.length; n++)
                            e(t[n]);
                    else
                        t.id && "string" == typeof t.id && (h.push(t.id),
                        s(t))
                }
        }, d = function(e) {
            e._isScroller || e.preventDefault()
        }, h = null, f = -1, m = [], g = 0, _ = null;
        !function() {
            if (!((document.getElementsByTagName("footer") || []).length > 0)) {
                var e = document.getElementsByClassName("container")[0];
                e && e.classList && e.classList.add("no-footer")
            }
        }();
        var v = !1;
        try {
            var S = Object.defineProperty({}, "passive", {
                get: function() {
                    v = !0
                }
            });
            window.addEventListener("passivesupport", null, S)
        } catch (e) {}
        var y = {
            disableScroll: function() {
                h = [],
                0 === m.length && (s(document.body),
                s(document.querySelector(".container")),
                window.addEventListener("touchmove", u, !0),
                window.addEventListener("touchstart", u, !0),
                window.addEventListener("touchend", u, !0));
                for (var e = 0; e < arguments.length; e++)
                    p(arguments[e])
            },
            enableScroll: function() {
                m.length && (function() {
                    if (m && m.length) {
                        for (var e = m.length - 2; e >= 0; e -= 2)
                            m[e].style.overflow = m[e + 1];
                        m = []
                    }
                }(),
                window.removeEventListener("touchmove", u, !0),
                window.removeEventListener("touchstart", u, !0),
                window.removeEventListener("touchend", u, !0))
            },
            onWindowResize: function(e) {
                "function" == typeof e && (window.onresize = function(e, t) {
                    return function() {
                        null !== e && e(),
                        t()
                    }
                }("function" == typeof window.onresize ? window.onresize : null, e))
            },
            disableScrollNew: function(e) {
                var t = !!v && {
                    passive: !0
                }
                  , n = !!v && {
                    passive: !1
                }
                  , a = function(e) {
                    e.addEventListener("touchstart", function() {
                        var t = e.scrollTop
                          , n = e.scrollHeight
                          , a = t + e.offsetHeight;
                        0 === t ? e.scrollTop = 1 : a === n && (e.scrollTop = t - 1)
                    }, t),
                    e.addEventListener("touchmove", function(t) {
                        e.offsetHeight < e.scrollHeight && (t._isScroller = !0)
                    }, t)
                };
                if ((e = e || []).nodeType)
                    a(e);
                else
                    for (var r in e) {
                        if (!e[r].nodeType)
                            return void console.error("disableEventNew方法参数错误");
                        a(e[r])
                    }
                document.body.addEventListener("touchmove", d, n),
                document.documentElement.addEventListener("touchmove", d, n)
            },
            disableBodyScroll: d,
            enableScrollNew: function() {
                document.body.removeEventListener("touchmove", d),
                document.documentElement.removeEventListener("touchmove", d)
            }
        }
          , A = {};
        A = function() {
            var e, t = {}, n = {};
            return e = "undefined" != typeof window && window ? window.requestAnimationFrame || window.webkitRequestAnimationFrame || function(e) {
                window.setTimeout(e, 1e3 / 60)
            }
            : function() {}
            ,
            t.Animation = {},
            t.getWindowWidth = function() {
                var e;
                return n.width,
                window ? e = window.innerWidth : document && document.body && (e = document.body.offsetWidth),
                n.width = Math.min(e || 0, 640),
                n.width
            }
            ,
            t.getWindowHeight = function() {
                var e;
                return n.height,
                window ? e = window.innerHeight : document && document.body && (e = document.body.offsetHeight),
                n.height = e || 0,
                n.height
            }
            ,
            t.getOffsetLeftOnBody = function(e) {
                return t.getOffsetLeft(e, document.body)
            }
            ,
            t.getOffsetTopOnBody = function(e) {
                return t.getOffsetTop(e, document.body)
            }
            ,
            t.getOffsetTop = function(e, t) {
                for (var n = 0; e && e != t; )
                    n += e.offsetTop,
                    e = e.offsetParent;
                return n
            }
            ,
            t.getOffsetFromParent = function(e, t) {
                for (var n = 0, a = 0, r = 0; e && t && e !== t; )
                    if (n += e.offsetTop,
                    a += e.offsetLeft,
                    e = e.offsetParent,
                    ++r >= 100)
                        return;
                return {
                    offsetTop: n,
                    offsetLeft: a
                }
            }
            ,
            t.getOffsetLeft = function(e, t) {
                for (var n = 0; e && e != t; )
                    n += e.offsetLeft,
                    e = e.offsetParent;
                return n
            }
            ,
            t.setScrollTop = function(e, t) {
                return t && t !== document.body ? (t.scrollTop = e,
                t) : 0 === e ? (document.body.scrollTop = 0,
                (document.documentElement || {}).scrollTop = 0,
                null) : (document.body.scrollTop = e,
                0 !== document.body.scrollTop ? document.body : ((document.documentElement || {}).scrollTop = e,
                !(!document.documentElement || 0 === document.documentElement.scrollTop) && document.documentElement))
            }
            ,
            t.getScrollTop = function(e) {
                return e && e !== document.body ? e.scrollTop : document.body.scrollTop + ((document.documentElement || {}).scrollTop || 0)
            }
            ,
            t.lazyLoadOnScroller = function(e, n, a, r) {
                var i = e;
                a = a || {};
                var o = r || document.body;
                if (i) {
                    var s = 1;
                    "number" == typeof a.pageVerticalRatio && (s = a.pageVerticalRatio);
                    var c = a.pageHorizontalRatio || 0
                      , l = a.disableHorizontalCheck || !1
                      , u = a.disableVerticalCheck || !1
                      , p = t.getScrollTop(o) || 0
                      , d = o.scrollLeft || 0
                      , h = r ? o.offsetHeight : t.getWindowHeight()
                      , f = r ? o.offsetWidth : t.getWindowWidth()
                      , m = Math.max(((window ? window.innerWidth : document && document.documentElement && document.documentElement.offsetWidth ? document.documentElement.offsetWidth : t.getWindowWidth()) - f) / 2, 0);
                    if (a.specwrapperHeight && (h = t.getWindowHeight()),
                    a.onlyInScroller) {
                        var g = t.getOffsetTop(i, o)
                          , _ = t.getOffsetLeft(i, o);
                        if (!(g >= p && g <= h + p && _ >= d && _ <= d + f))
                            return
                    }
                    var v, S = (a.onlyInScroller ? t.getScrollTop(i) : t.getScrollTop(o)) || 0, y = (a.onlyInScroller ? i.scrollLeft : o.scrollLeft) || 0, A = a.onlyInScroller ? i.offsetHeight : h, E = a.onlyInScroller ? i.offsetWidth : f, C = Math.max(S - A * s, 0), b = S + A * (s + 1), I = Math.max(y - E * c, 0), T = y + E * (c + 1), w = !1, N = [];
                    N = a ? a.byClassName ? e.getElementsByClassName(a.byClassName) : a.byTagName ? e.getElementsByTagName(a.byTagName) : a.querySelectorAll ? document.querySelectorAll(a.querySelectorAll) : e.getElementsByTagName("img") : e.getElementsByTagName("img");
                    for (var k = n || N.length, R = 0; R < k; R++) {
                        var P = (v = N[R] || {}).getAttribute("data-url") || v.getAttribute("data-imgUrl");
                        if (v.dataset && P && v.src !== P) {
                            var D = t.getOffsetTop(v, a.onlyInScroller ? i : o)
                              , L = D + v.offsetHeight;
                            if (u || D >= C && D <= b || L >= C && L <= b) {
                                var O = t.getOffsetLeft(v, a.onlyInScroller ? i : o);
                                O = Math.max(O - m, 0),
                                a.onlyInScroller || (O -= i.scrollLeft);
                                var M = O + v.offsetWidth;
                                (l || O <= T && O >= I || M <= T && M >= I) && (v.src = P,
                                w = !0)
                            } else if (D > b)
                                break
                        }
                    }
                    return w
                }
            }
            ,
            t.addGoTopButton = function(e, n, a) {
                e = e || document.body,
                n = n || document.body;
                var r = document.createElement("div");
                r.innerHTML = "<span>顶部</span>",
                r.className = "go-top",
                n.appendChild(r);
                var i = function() {
                    t.getScrollTop(e) < t.getWindowHeight() ? r.className = "go-top top-button-hide" : r.className = "go-top top-button-show",
                    a && "function" == typeof a && a()
                };
                e.addEventListener("scroll", function() {
                    i()
                }, !1),
                r.addEventListener("click", function() {
                    t.setScrollTop(0, e),
                    i()
                }, !1),
                i()
            }
            ,
            t.Animation.Funcs = {
                Linear: function(e, t, n, a) {
                    return n * e / a + t
                },
                Cubic: {
                    easeIn: function(e, t, n, a) {
                        return n * (e /= a) * e * e + t
                    },
                    easeOut: function(e, t, n, a) {
                        return n * ((e = e / a - 1) * e * e + 1) + t
                    },
                    easeInOut: function(e, t, n, a) {
                        return (e /= a / 2) < 1 ? n / 2 * e * e * e + t : n / 2 * ((e -= 2) * e * e + 2) + t
                    }
                },
                Sine: {
                    easeIn: function(e, t, n, a) {
                        return -n * Math.cos(e / a * (Math.PI / 2)) + n + t
                    },
                    easeOut: function(e, t, n, a) {
                        return n * Math.sin(e / a * (Math.PI / 2)) + t
                    },
                    easeInOut: function(e, t, n, a) {
                        return -n / 2 * (Math.cos(Math.PI * e / a) - 1) + t
                    }
                },
                Quart: {
                    easeIn: function(e, t, n, a) {
                        return n * (e /= a) * e * e * e + t
                    },
                    easeOut: function(e, t, n, a) {
                        return -n * ((e = e / a - 1) * e * e * e - 1) + t
                    },
                    easeInOut: function(e, t, n, a) {
                        return (e /= a / 2) < 1 ? n / 2 * e * e * e * e + t : -n / 2 * ((e -= 2) * e * e * e - 2) + t
                    }
                }
            },
            t.Animation.scrollLeftTo = function(e, n, a, r) {
                (a = a || {}).attr = "scrollLeft",
                t.Animation.gradualChange(e, n, a, r)
            }
            ,
            t.Animation.gradualChange = function(n, a, r, i) {
                if (n && void 0 !== a) {
                    var o = (r = r || {}).fn || t.Animation.Funcs.Linear
                      , s = r.wrapValueFn || null
                      , c = r.getValueFn || null
                      , l = r.during || 60
                      , u = r.callbackTimeout || 0
                      , p = r.inStyle || !1
                      , d = r.stopAdvance || 0
                      , h = r.attr;
                    if (h) {
                        var f = 0
                          , m = 0
                          , g = function() {
                            u ? i && setTimeout(i, u) : i && i()
                        };
                        !function t() {
                            f++;
                            var r = 0;
                            r = "function" == typeof c ? c(m) : n[h];
                            var i = m = o(f, r, a - r, l);
                            "function" == typeof s && (i = s(m, f)),
                            p ? n.style[h] = i : n[h] = i,
                            f > l - d ? g() : f < l ? e(t) : g()
                        }()
                    } else
                        i && i()
                }
            }
            ,
            t.isNodeInPath = function(e, t, n, a) {
                var r = !1;
                if (!e || !t || !n)
                    return r;
                a = a || {};
                for (var i = t; i; ) {
                    if (i === e) {
                        r = !0;
                        break
                    }
                    a.lastMiddleNode = i,
                    i = i.parentNode
                }
                return r
            }
            ,
            t.getCDNImgURL = function(e, t) {
                e = "http://pinduoduoimg.yangkeduo.com/" + e;
                return (t = t || {}).doCompress && (e = this.cdnCompress(e, t.type, t.webpEnable)),
                e
            }
            ,
            t.addWaterMark = function(e, t, n) {
                e = e || "";
                var a = (t = t || "").substr(0, 1) || "!";
                return e.indexOf(a) >= 0 && !n ? e : (((e = e.split(a)[0]).indexOf("upaiyun.com") >= 0 || e.indexOf("img.yangkeduo.com") >= 0 || e.indexOf("img-cn-shanghai.aliyuncs") >= 0) && (e += t),
                e)
            }
            ,
            t.disableScroll = y.disableScroll,
            t.enableScroll = y.enableScroll,
            t.onWindowResize = y.onWindowResize,
            t.disableScrollNew = y.disableScrollNew,
            t.disableBodyScroll = y.disableBodyScroll,
            t.enableScrollNew = y.enableScrollNew,
            t
        }();
        t.default = A
    },
    u16y: function(e, t, n) {
        "use strict";
        var a = n("b5fu")
          , r = n("xnWZ")
          , i = n("SJUw")
          , o = n.n(i)
          , s = n("3OdE")
          , c = n("YEIV")
          , l = n.n(c)
          , u = n("sk9p")
          , p = n.n(u)
          , d = n("q1tI")
          , h = n.n(d)
          , f = n("7VIw")
          , m = n.n(f)
          , g = n("0Dta")
          , _ = n("i8i4")
          , v = n.n(_)
          , S = n("u/J7")
          , y = function(e) {
            var t, n = e.index, a = e.height, r = e.width, i = e.imageList, o = e.onClose, s = Object(d.useState)(+n || 0), c = p()(s, 2), u = c[0], f = c[1];
            Object(d.useEffect)(function() {
                return S.default.disableScrollNew(),
                function() {
                    S.default.enableScrollNew()
                }
            }, [i, n]);
            var _ = i.map(function(e, t) {
                return h.a.createElement("div", {
                    key: t,
                    style: {
                        background: 'center no-repeat url("' + Object(g.c)(e) + '")',
                        backgroundSize: "contain",
                        height: a,
                        width: r
                    }
                })
            });
            return h.a.createElement("div", {
                style: (t = {
                    position: "fixed",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 9999999,
                    background: "#000",
                    display: "flex"
                },
                l()(t, "display", "-webkit-flex"),
                l()(t, "justifyContent", "center"),
                l()(t, "WebkitJustifyContent", "center"),
                l()(t, "WebkitAlignItems", "center"),
                l()(t, "alignItems", "center"),
                t),
                onClick: o
            }, h.a.createElement(m.a, {
                enableMouseEvents: !0,
                index: u,
                onChangeIndex: function(e) {
                    f(e)
                }
            }, _))
        }
          , A = "data:image/webp;base64,UklGRlAAAABXRUJQVlA4WAoAAAAQAAAADwAADwAAQUxQSBIAAAABBxAR/Q8ABOH/3EFE/1MDAABWUDggGAAAADABAJ0BKhAAEAACACYlpAADcAD+/PQAAA=="
          , E = s.a.constant
          , C = E.CDNConstant
          , b = C.AliImageCDN
          , I = C.TencentImageCDN
          , T = C.ImageCDNType
          , w = C.TENCENT_COMPRESS_DEFAULT
          , N = {
            getCDNImgURL: function(e) {
                return this.httpsSafe(E.CDNImgHostName + e)
            },
            addWaterMark: function(e, t, n) {
                if ((e = e || "").indexOf("!") >= 0 && !n)
                    return e;
                e = e.split("!")[0];
                var a = this.getImageCDNType(e);
                return (e.indexOf("upaiyun.com") >= 0 || a === T.ALI || a === T.TENCENT) && (e += t),
                e
            },
            upaiyunCompress: function(e, t, n) {
                if ((e = e || "").indexOf("!") >= 0 || e.indexOf("@") >= 0 || e.indexOf("x-oss-process") >= 0 || e.indexOf(".gif") >= 0)
                    return e;
                var a = this.getImageCDNType(e);
                return e.indexOf("upaiyun.com") > 0 ? (t = t || "750",
                e.indexOf("weishoptest") > 0 ? e += "!640" : e += "!" + t) : a === T.ALI ? (t = t || E.CompressPipe.Default,
                e += "@" + (t += n || this.webpEnable ? ".webp" : ".src")) : a === T.TENCENT && (e = e.split("?")[0],
                n || this.webpEnable ? e += "?" + w : e += "?imageMogr2/quality/70"),
                e
            },
            cdnCompress: function(e, t, n) {
                return this.httpsSafe(this.upaiyunCompress(e, t, n))
            },
            httpsSafe: function(e) {
                if (!e)
                    return e;
                var t = !1;
                return t = !(location || {}).href.match(/^https?:/),
                e.replace(/^https?:\/\//, t ? "https://" : "//")
            },
            getImageCDNType: function(e) {
                var t = ((e || "").match(/\/\/([\w+\.]+)\//) || [])[1] || "";
                return b.indexOf(t) >= 0 ? T.ALI : I.indexOf(t) >= 0 ? T.TENCENT : t.match(/t\d+img\.yangkeduo\.com/) ? T.TENCENT : t.match(/a\d+img\.yangkeduo\.com/) ? T.ALI : T.DEFAULT
            },
            getSquareAvatar: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return this.getRoundAvatar(e, t)
            },
            getRoundAvatar: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
                  , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                  , n = this.getImageCDNType(e)
                  , a = t.size || 100
                  , r = t.radius || 100;
                if (T.ALI === n)
                    return this.xOssProcess(e, {
                        processes: ["resize,w_" + a, "circle,r_" + r, "format,png"]
                    });
                if (T.TENCENT === n) {
                    var i = encodeURIComponent("|");
                    return this.imageMogr2(e, {
                        processes: ["thumbnail/" + a + "x" + i + "imageMogr2/iradius/" + r / 2 + "/format/png"]
                    })
                }
                return e
            },
            imageMogr2: function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
                  , t = arguments[1];
                if (this.getImageCDNType(e) !== T.TENCENT)
                    return e;
                var n = e.split("?")[0];
                return t && t.processes && t.processes.length ? n + "?imageMogr2" + (t.processes || []).reduce(function(e, t) {
                    return e + "/" + t
                }, "") : e
            },
            xOssProcess: function(e, t) {
                if (this.getImageCDNType(e) !== T.ALI)
                    return e;
                var n = e = e || "";
                if (e.indexOf("!") >= 0 ? n = e.split("!")[0] : e.indexOf("@") >= 0 ? n = e.split("@")[0] : e.indexOf("?") >= 0 && (n = e.split("?")[0]),
                t && t.method) {
                    var a = t.actions || {}
                      , r = "";
                    for (var i in a) {
                        r += "," + i + "_" + a[i]
                    }
                    return n + (r ? "?x-oss-process=image/" + t.method + r : "")
                }
                return t && t.processes && t.processes.length ? n + "?x-oss-process=image" + (t.processes || []).reduce(function(e, t) {
                    return e + "/" + t
                }, "") : n
            },
            webpEnable: !1,
            viewImages: function(e, t, n) {
                if (e = e.replace(/^\/\//, "http://"),
                t && (t = t.map(function(e) {
                    return e.replace(/^\/\//, "http://")
                })),
                r.b.isNativeImageViewerVersion) {
                    null == t && (t = [e]);
                    var a = t.indexOf(e);
                    a < 0 && (a = 0);
                    var i = t.map(function(e) {
                        return {
                            url: e
                        }
                    });
                    o.a.callNative("JSNavigation", "modal", {
                        type: "photo_browse",
                        props: {
                            browse_items: i,
                            current_index: a
                        },
                        navigation_bar: {
                            hidden: !0
                        }
                    })
                } else {
                    void 0 !== n && null != n || (n = {});
                    var s = n.ViewNotWechatInteraface || !1;
                    t = t || [e],
                    null != window.wx && r.b.isWeChatPlatform() && !s ? wx.previewImage({
                        urls: t,
                        current: e
                    }) : function(e, t) {
                        var n = document.createElement("div");
                        document.body.appendChild(n),
                        v.a.render(h.a.createElement(y, {
                            height: window.innerHeight + "px",
                            width: window.innerWidth + "px",
                            imageList: t,
                            index: t.indexOf(e),
                            onClose: function() {
                                setTimeout(function() {
                                    v.a.unmountComponentAtNode(n),
                                    document.body.removeChild(n),
                                    n = null
                                }, 0)
                            }
                        }), n)
                    }(e, t)
                }
            }
        };
        t.a = N;
        !function() {
            var e = E.CookieKey.UA;
            if ("undefined" != typeof navigator) {
                var t = navigator.userAgent || navigator.vendor;
                if (t = encodeURIComponent(t),
                a.a.getCookieByName(e) !== t) {
                    var n = {};
                    n[e] = t,
                    a.a.setCookie(n);
                    var r = {};
                    r[E.CookieKey.WebpEnable] = null,
                    a.a.setCookie(r)
                }
            }
        }(),
        function() {
            if (E && a.a && "undefined" != typeof document) {
                var e = E.CookieKey.WebpEnable
                  , t = a.a.getCookieByName(e);
                if (t)
                    N.webpEnable = "1" === t;
                else {
                    var n = document.createElement("img");
                    n.onload = function() {
                        if (n.height && n.width) {
                            N.webpEnable = !0;
                            var t = {};
                            t[e] = "1",
                            a.a.setCookie(t)
                        }
                    }
                    ,
                    n.onerror = function() {
                        var t = {};
                        t[e] = "0",
                        a.a.setCookie(t)
                    }
                    ,
                    n.src = A
                }
            }
        }()
    },
    uSI5: function(e, t, n) {
        "use strict";
        function a(e, t) {
            var n = (65535 & e) + (65535 & t);
            return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
        }
        function r(e, t, n, r, i, o) {
            return a(function(e, t) {
                return e << t | e >>> 32 - t
            }(a(a(t, e), a(r, o)), i), n)
        }
        function i(e, t, n, a, i, o, s) {
            return r(t & n | ~t & a, e, t, i, o, s)
        }
        function o(e, t, n, a, i, o, s) {
            return r(t & a | n & ~a, e, t, i, o, s)
        }
        function s(e, t, n, a, i, o, s) {
            return r(t ^ n ^ a, e, t, i, o, s)
        }
        function c(e, t, n, a, i, o, s) {
            return r(n ^ (t | ~a), e, t, i, o, s)
        }
        function l(e, t) {
            e[t >> 5] |= 128 << t % 32,
            e[14 + (t + 64 >>> 9 << 4)] = t;
            var n = void 0
              , r = void 0
              , l = void 0
              , u = void 0
              , p = void 0
              , d = 1732584193
              , h = -271733879
              , f = -1732584194
              , m = 271733878;
            for (n = 0; n < e.length; n += 16)
                r = d,
                l = h,
                u = f,
                p = m,
                h = c(h = c(h = c(h = c(h = s(h = s(h = s(h = s(h = o(h = o(h = o(h = o(h = i(h = i(h = i(h = i(h, f = i(f, m = i(m, d = i(d, h, f, m, e[n], 7, -680876936), h, f, e[n + 1], 12, -389564586), d, h, e[n + 2], 17, 606105819), m, d, e[n + 3], 22, -1044525330), f = i(f, m = i(m, d = i(d, h, f, m, e[n + 4], 7, -176418897), h, f, e[n + 5], 12, 1200080426), d, h, e[n + 6], 17, -1473231341), m, d, e[n + 7], 22, -45705983), f = i(f, m = i(m, d = i(d, h, f, m, e[n + 8], 7, 1770035416), h, f, e[n + 9], 12, -1958414417), d, h, e[n + 10], 17, -42063), m, d, e[n + 11], 22, -1990404162), f = i(f, m = i(m, d = i(d, h, f, m, e[n + 12], 7, 1804603682), h, f, e[n + 13], 12, -40341101), d, h, e[n + 14], 17, -1502002290), m, d, e[n + 15], 22, 1236535329), f = o(f, m = o(m, d = o(d, h, f, m, e[n + 1], 5, -165796510), h, f, e[n + 6], 9, -1069501632), d, h, e[n + 11], 14, 643717713), m, d, e[n], 20, -373897302), f = o(f, m = o(m, d = o(d, h, f, m, e[n + 5], 5, -701558691), h, f, e[n + 10], 9, 38016083), d, h, e[n + 15], 14, -660478335), m, d, e[n + 4], 20, -405537848), f = o(f, m = o(m, d = o(d, h, f, m, e[n + 9], 5, 568446438), h, f, e[n + 14], 9, -1019803690), d, h, e[n + 3], 14, -187363961), m, d, e[n + 8], 20, 1163531501), f = o(f, m = o(m, d = o(d, h, f, m, e[n + 13], 5, -1444681467), h, f, e[n + 2], 9, -51403784), d, h, e[n + 7], 14, 1735328473), m, d, e[n + 12], 20, -1926607734), f = s(f, m = s(m, d = s(d, h, f, m, e[n + 5], 4, -378558), h, f, e[n + 8], 11, -2022574463), d, h, e[n + 11], 16, 1839030562), m, d, e[n + 14], 23, -35309556), f = s(f, m = s(m, d = s(d, h, f, m, e[n + 1], 4, -1530992060), h, f, e[n + 4], 11, 1272893353), d, h, e[n + 7], 16, -155497632), m, d, e[n + 10], 23, -1094730640), f = s(f, m = s(m, d = s(d, h, f, m, e[n + 13], 4, 681279174), h, f, e[n], 11, -358537222), d, h, e[n + 3], 16, -722521979), m, d, e[n + 6], 23, 76029189), f = s(f, m = s(m, d = s(d, h, f, m, e[n + 9], 4, -640364487), h, f, e[n + 12], 11, -421815835), d, h, e[n + 15], 16, 530742520), m, d, e[n + 2], 23, -995338651), f = c(f, m = c(m, d = c(d, h, f, m, e[n], 6, -198630844), h, f, e[n + 7], 10, 1126891415), d, h, e[n + 14], 15, -1416354905), m, d, e[n + 5], 21, -57434055), f = c(f, m = c(m, d = c(d, h, f, m, e[n + 12], 6, 1700485571), h, f, e[n + 3], 10, -1894986606), d, h, e[n + 10], 15, -1051523), m, d, e[n + 1], 21, -2054922799), f = c(f, m = c(m, d = c(d, h, f, m, e[n + 8], 6, 1873313359), h, f, e[n + 15], 10, -30611744), d, h, e[n + 6], 15, -1560198380), m, d, e[n + 13], 21, 1309151649), f = c(f, m = c(m, d = c(d, h, f, m, e[n + 4], 6, -145523070), h, f, e[n + 11], 10, -1120210379), d, h, e[n + 2], 15, 718787259), m, d, e[n + 9], 21, -343485551),
                d = a(d, r),
                h = a(h, l),
                f = a(f, u),
                m = a(m, p);
            return [d, h, f, m]
        }
        function u(e) {
            var t = void 0
              , n = ""
              , a = 32 * e.length;
            for (t = 0; t < a; t += 8)
                n += String.fromCharCode(e[t >> 5] >>> t % 32 & 255);
            return n
        }
        function p(e) {
            var t = void 0
              , n = [];
            for (n[(e.length >> 2) - 1] = void 0,
            t = 0; t < n.length; t += 1)
                n[t] = 0;
            var a = 8 * e.length;
            for (t = 0; t < a; t += 8)
                n[t >> 5] |= (255 & e.charCodeAt(t / 8)) << t % 32;
            return n
        }
        function d(e) {
            var t = ""
              , n = void 0
              , a = void 0;
            for (a = 0; a < e.length; a += 1)
                n = e.charCodeAt(a),
                t += "0123456789abcdef".charAt(n >>> 4 & 15) + "0123456789abcdef".charAt(15 & n);
            return t
        }
        function h(e) {
            return unescape(encodeURIComponent(e))
        }
        function f(e) {
            return function(e) {
                return u(l(p(e), 8 * e.length))
            }(h(e))
        }
        function m(e, t) {
            return function(e, t) {
                var n = void 0
                  , a = p(e)
                  , r = []
                  , i = [];
                for (r[15] = i[15] = void 0,
                a.length > 16 && (a = l(a, 8 * e.length)),
                n = 0; n < 16; n += 1)
                    r[n] = 909522486 ^ a[n],
                    i[n] = 1549556828 ^ a[n];
                var o = l(r.concat(p(t)), 512 + 8 * t.length);
                return u(l(i.concat(o), 640))
            }(h(e), h(t))
        }
        var g = function(e, t, n) {
            return t ? n ? m(t, e) : function(e, t) {
                return d(m(e, t))
            }(t, e) : n ? f(e) : function(e) {
                return d(f(e))
            }(e)
        };
        var _ = function(e) {
            var t = 0;
            e = e.toString();
            for (var n = 0; n < e.length; n++)
                t = (t << 5) - t + e.charCodeAt(n) & 4294967295;
            return t
        };
        var v = function(e, t) {
            var n = g(e + t).toUpperCase();
            return _(n)
        }
          , S = n("GQeE")
          , y = n.n(S);
        var A = function(e, t, n) {
            n = parseInt(n, 10) || 0,
            e = e || 100;
            var a = v(t = t || 0, n) % e;
            return a < 0 && (a += e),
            a
        };
        var E = function(e, t, n) {
            if (e = e || {},
            t = parseInt(t, 10) || 0,
            n = n || !1,
            0 === t || n)
                return e.defaultModel;
            var a = A(e.bucketCount, e.salt, t)
              , r = e.models || {}
              , i = [];
            i = e.modelKeyArr && e.modelKeyArr.length > 0 ? e.modelKeyArr : y()(r);
            var o = function() {
                for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t = arguments[1], n = y()(e), a = 0; a < n.length; a++) {
                    var r = n[a];
                    if ((e[r].whiteList || []).includes(t))
                        return r
                }
                return null
            }(r, t);
            if (o)
                return o;
            for (var s = 0; s < i.length; s++) {
                var c = i[s]
                  , l = r[c];
                if (!l)
                    break;
                if (!(l.blackList.indexOf(t) >= 0) && a < (l.buckets || 0))
                    return c
            }
            return e.defaultModel
        };
        n.d(t, "b", function() {
            return A
        });
        t.a = {
            getHashCode: v,
            getTriggerResult: A,
            getTestStrategy: E,
            hashCode: _
        }
    },
    uf4C: function(e, t, n) {
        "use strict";
        var a = n("b5fu")
          , r = n("EJiy")
          , i = n.n(r)
          , o = {
            SpecialRegExp: [{
                regExp: /(\/index.html)|(\/$)/,
                page: "index"
            }, {
                regExp: /\/goods\d*.html/,
                page: "goods"
            }, {
                regExp: /\/group\d*.html/,
                page: "group"
            }],
            PageInfo: {
                index: {
                    pv: {},
                    pageSN: 10002
                },
                spike: {
                    pv: {},
                    pageName: "seckill",
                    pageSN: 10025,
                    title: "限时秒杀"
                },
                brand_spike: {
                    pv: {},
                    pageSN: 10087,
                    pageName: "brand_spike",
                    title: "品牌秒杀"
                },
                super_spike: {
                    pv: {}
                },
                subject: {
                    pv: {
                        keys: ["subject_id"]
                    },
                    pageSN: 10026,
                    native: {
                        android: {
                            name: "pdd_subject",
                            version: "1.3.2"
                        },
                        ios: {
                            name: "pdd_subject",
                            version: "2.1.6"
                        }
                    }
                },
                spec99: {
                    pageName: "bargain"
                },
                free_trial_page: {
                    pv: {},
                    pageName: "free_try",
                    title: "免费试用团"
                },
                lottery: {
                    pv: {},
                    title: "抽奖"
                },
                catgoods: {
                    pv: {
                        keys: [{
                            key: "opt_id",
                            mapping: ["cat_id"]
                        }, {
                            key: "opt_type",
                            mapping: ["cat_type"]
                        }]
                    },
                    pageSN: 10028,
                    pageName: "opt",
                    native: {
                        android: {
                            name: "category",
                            version: "1.4.0"
                        },
                        ios: {
                            name: "pdd_category",
                            version: "2.1.8",
                            queryMap: {
                                opt_id: "category_id",
                                opt_type: "category_type",
                                opt_name: "category_name"
                            }
                        }
                    }
                },
                category_recommend: {
                    pv: {
                        keys: ["top_cat_ids", "cat_ids"]
                    },
                    title: "拼多多热卖精选"
                },
                new_arrivals: {
                    pv: {},
                    pageSN: 10017,
                    pageName: "shangxin"
                },
                rank_hot: {
                    pv: {},
                    pageSN: 10029,
                    pageName: "hotcity"
                },
                prime_subjects: {
                    pv: {},
                    pageSN: 10030,
                    pageName: "selected_subject"
                },
                haitao: {
                    pv: {},
                    pageSN: 10082
                },
                classification: {
                    pv: {},
                    pageName: "search",
                    pageSN: 10031,
                    native: {
                        android: {
                            name: "classification",
                            version: "3.0.0"
                        },
                        ios: {
                            name: "pdd_search",
                            version: "3.0.0"
                        }
                    }
                },
                search_result: {
                    pv: {
                        keys: [{
                            key: "query",
                            mapping: ["search_key"]
                        }]
                    },
                    pageSN: 10015
                },
                personal: {
                    pv: {},
                    pageSN: 10001
                },
                pincard_museum: {
                    pv: {},
                    pageSN: 10075,
                    title: "拼单卡收藏馆",
                    native: {
                        android: {
                            name: "pdd_card_gallery",
                            version: "3.39.0"
                        },
                        ios: {
                            name: "pdd_card_gallery",
                            version: "3.39.0"
                        }
                    }
                },
                pincard_museum_guest: {
                    pv: {
                        keys: ["to_uid"]
                    },
                    pageSN: 10097,
                    title: "拼单卡收藏馆"
                },
                pincard_reward: {
                    pv: {},
                    pageSN: 10077,
                    title: "集卡奖励",
                    native: {
                        android: {
                            name: "pdd_card_reward",
                            version: "3.39.0"
                        },
                        ios: {
                            name: "pdd_card_reward",
                            version: "3.39.0"
                        }
                    }
                },
                pincard_give: {
                    pv: {
                        keys: ["from_uid", "card_id", "type"]
                    },
                    pageSN: 10078
                },
                pincard_ask: {
                    pv: {
                        keys: ["to_uid", "request_id", "type"]
                    },
                    pageSN: 10079
                },
                pincard_mine: {
                    native: {
                        android: {
                            name: "pdd_card_main_frame",
                            version: "4.33.0"
                        },
                        ios: {
                            name: "pdd_card_main_frame",
                            version: "4.33.0"
                        }
                    }
                },
                pincard_brand_coupon: {
                    native: {
                        android: {
                            name: "pdd_card_brand_coupon",
                            version: "4.23.0"
                        },
                        ios: {
                            name: "pdd_card_brand_coupon",
                            version: "4.23.0"
                        }
                    }
                },
                pincard_brand_coupon_new: {
                    native: {
                        android: {
                            name: "pdd_card_brand_coupon_new",
                            version: "4.34.0"
                        },
                        ios: {
                            name: "pdd_card_brand_coupon_new",
                            version: "4.34.0"
                        }
                    }
                },
                timeline: {
                    pv: {},
                    pageSN: 10104,
                    title: "拼小圈",
                    native: {
                        android: {
                            name: "pdd_moments",
                            version: "3.49.0"
                        },
                        ios: {
                            name: "pdd_moments",
                            version: "3.49.0"
                        }
                    }
                },
                timeline_manual: {
                    pv: {},
                    pageSN: 10165,
                    title: "拼小圈隐私保护说明"
                },
                timeline_notification: {
                    pv: {},
                    pageSN: 10189,
                    title: "拼小圈提醒"
                },
                timeline_detail: {
                    pv: {},
                    pageSN: 10190,
                    title: "动态详情",
                    native: {
                        android: {
                            name: "pdd_moments_detail",
                            version: "3.54.0"
                        },
                        ios: {
                            name: "pdd_moments_detail",
                            version: "3.54.0"
                        }
                    }
                },
                profile: {
                    pv: {
                        keys: ["other_uin"]
                    },
                    pageName: "friend_profile",
                    title: "个人主页",
                    pageSN: 10056,
                    native: {
                        android: {
                            name: "pdd_friend_home",
                            version: "3.42.0"
                        },
                        ios: {
                            name: "pdd_friend_home",
                            version: "3.42.0"
                        }
                    }
                },
                my_friends: {
                    pv: {},
                    title: "我的拼友",
                    pageSN: 10061,
                    native: {
                        android: {
                            name: "pdd_friends",
                            version: "3.42.0"
                        },
                        ios: {
                            name: "pdd_friends",
                            version: "3.42.0"
                        }
                    }
                },
                friends_requests: {
                    pv: {},
                    title: "拼友申请",
                    pageName: "requesting_friends",
                    pageSN: 10060,
                    native: {
                        android: {
                            name: "pdd_requesting_friends",
                            version: "3.42.0"
                        },
                        ios: {
                            name: "pdd_requesting_friends",
                            version: "3.42.0"
                        }
                    }
                },
                friends_recommends: {
                    pv: {},
                    title: "推荐拼友",
                    pageName: "recommended_friends",
                    pageSN: 10059,
                    native: {
                        android: {
                            name: "pdd_recommended_friends",
                            version: "3.42.0"
                        },
                        ios: {
                            name: "pdd_recommended_friends",
                            version: "3.42.0"
                        }
                    }
                },
                orders: {
                    pv: {
                        keys: ["type"]
                    },
                    pageName: "my_order",
                    pageSN: 10032,
                    requireLogin: !0,
                    title: "我的订单",
                    native: {
                        android: {
                            name: "pdd_orders",
                            version: "2.6.0"
                        },
                        ios: {
                            name: "pdd_orders",
                            version: "2.14.0"
                        }
                    }
                },
                personal_order_result: {
                    pv: {},
                    pageSN: 10084
                },
                friend_pay: {
                    pv: {
                        keys: ["order_sn"]
                    }
                },
                groups: {
                    pv: {
                        indiv: !0
                    },
                    pageSN: 10072,
                    pageName: "my_group",
                    requireLogin: !0,
                    title: "我的拼单"
                },
                likes: {
                    pv: {
                        keys: ["favorite_type"]
                    },
                    pageSN: 10034,
                    requireLogin: !0,
                    title: "商品收藏",
                    native: {
                        android: {
                            name: "pdd_favorite",
                            version: "4.33.0"
                        },
                        ios: {
                            name: "pdd_favorite_goods_new_ui",
                            version: "4.30.0"
                        }
                    }
                },
                mylottery: {
                    pv: {},
                    pageSN: 10035,
                    pageName: "my_lottery",
                    requireLogin: !0,
                    title: "我的抽奖"
                },
                chat_list: {
                    pv: {},
                    pageSN: 10051,
                    pageName: "new_chat_list",
                    requireLogin: !0,
                    title: "聊天"
                },
                recent_grouping: {
                    pv: {},
                    requireLogin: !0,
                    title: "最近拼单的人"
                },
                coupons: {
                    pv: {},
                    pageName: "my_coupons",
                    pageSN: 10037,
                    requireLogin: !0,
                    title: "我的优惠券"
                },
                coupon_group_share: {
                    pv: {
                        keys: ["share_code"]
                    },
                    keyParams: {
                        needTimeline: !0
                    },
                    pageName: "coupon_group_share",
                    requireLogin: !0
                },
                complaint_list: {
                    pv: {},
                    pageName: "complaint",
                    requireLogin: !0,
                    pageSN: 10132,
                    title: "退款/售后列表"
                },
                order: {
                    pv: {
                        keys: ["order_sn"]
                    },
                    pageSN: 10038,
                    pageName: "order_detail",
                    requireLogin: !0
                },
                group: {
                    pv: {
                        indiv: !1,
                        keys: ["group_order_id"]
                    },
                    pageSN: 10024,
                    pageName: "group_detail",
                    requireLogin: !0,
                    tkShareClick: !0
                },
                goods: {
                    pv: {
                        keys: ["goods_id"]
                    },
                    pageSN: 10014,
                    pageName: "goods_detail",
                    tkShareClick: !0,
                    native: {
                        android: {
                            name: "pdd_goods_detail",
                            version: "3.13.0"
                        },
                        ios: {
                            name: "pdd_goods_detail",
                            version: "3.15.0"
                        }
                    }
                },
                order_checkout: {
                    pv: {
                        keys: ["goods_id", "sku_id", "group_id", {
                            key: "goods_number",
                            default: 1
                        }]
                    },
                    pageSN: 10004,
                    requireLogin: !0
                },
                mall_page: {
                    pv: {
                        keys: [{
                            key: "mall_id",
                            mapping: ["amp;mall_id"]
                        }]
                    },
                    pageName: "mall",
                    native: {
                        android: {
                            name: "pdd_mall",
                            version: "2.1.0"
                        },
                        ios: {
                            name: "pdd_mall",
                            version: "1.3.0"
                        }
                    },
                    pageSN: 10039
                },
                mall_certificates: {
                    pv: {
                        keys: ["mall_id"]
                    },
                    pageName: "mall_certificates",
                    requireLogin: !0,
                    title: "经营证照"
                },
                mall_receipt_detail: {
                    pv: {},
                    pageName: "mall_receipt_detail",
                    pageSN: 10210,
                    requireLogin: !0
                },
                tzfree_list: {
                    pv: {},
                    pageSN: 10040,
                    pageName: "free_group_list"
                },
                free_voucher: {
                    title: "我的免单券",
                    pv: {},
                    pageSN: 10040,
                    pageName: "free_voucher"
                },
                coupon_resurgence: {
                    title: "可复活优惠券",
                    pv: {},
                    pageSN: 10206,
                    pageName: "coupon_resurgence"
                },
                coupon_activity: {
                    title: "获取更多红包",
                    pv: {},
                    pageSN: 10216,
                    pageName: "coupon_activity"
                },
                expiring_coupons: {
                    pv: {
                        keys: ["expire_batch_ids"]
                    },
                    pageName: "expired_coupon",
                    requireLogin: !0
                },
                coupon_push_someusers: {
                    requireLogin: !0
                },
                coupon_event_v2: {
                    pv: {},
                    pageName: "red_packet",
                    requireLogin: !0
                },
                coupon_event_tmp: {
                    pv: {},
                    pageName: "red_packet",
                    requireLogin: !0
                },
                chat_detail: {
                    pv: {
                        keys: ["mall_id"]
                    },
                    pageName: "talk",
                    pageSN: 10041,
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "chat",
                            version: "3.30.0"
                        },
                        ios: {
                            name: "chat",
                            version: "3.30.0"
                        }
                    }
                },
                chat_detail_friends: {
                    pv: {
                        keys: ["other_uin"]
                    },
                    pageSN: 10052,
                    pageName: "chat_detail_friends",
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "pdd_friend_chat",
                            version: "3.42.0"
                        },
                        ios: {
                            name: "pdd_friend_chat",
                            version: "3.42.0"
                        }
                    }
                },
                chat_detail_logistics: {
                    pv: {},
                    pageSN: 10935,
                    pageName: "chat_detail_logistics",
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "logistics_chat",
                            version: "4.19.0"
                        },
                        ios: {
                            name: "logistics_chat",
                            version: "4.19.0"
                        }
                    }
                },
                additional_comments: {
                    pv: {},
                    requireLogin: !0,
                    pageSN: 10042,
                    native: {
                        android: {
                            name: "pdd_additional_comment",
                            version: "3.20.0"
                        },
                        ios: {
                            name: "pdd_additional_comment",
                            version: "3.20.0"
                        }
                    }
                },
                address: {
                    pv: {},
                    requireLogin: !0
                },
                addresses: {
                    pv: {},
                    pageSN: 10005,
                    requireLogin: !0,
                    title: "收货地址",
                    native: {
                        android: {
                            name: "address",
                            version: "1.3.1"
                        },
                        ios: {
                            name: "address",
                            version: "2.1.4"
                        }
                    }
                },
                alipay_callback: {
                    pv: {}
                },
                wechat_h5_pay_callback: {
                    pv: {},
                    requireLogin: !0
                },
                anniversary: {},
                app_about: {
                    pv: {}
                },
                app: {},
                app_new_user_popup: {
                    pv: {
                        indiv: !0
                    }
                },
                authorize: {
                    pv: {},
                    requireLogin: !0
                },
                black_friday: {},
                comments: {
                    pv: {
                        keys: ["order_sn"]
                    },
                    pageSN: 10022,
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "pdd_comment",
                            version: "3.20.0"
                        },
                        ios: {
                            name: "pdd_comment",
                            version: "3.20.0"
                        }
                    }
                },
                complaint_guide: {
                    pv: {}
                },
                complaint_old: {
                    pv: {},
                    requireLogin: !0
                },
                complaint_mall: {
                    title: "投诉商家",
                    pageSN: 10146
                },
                coupon_recommend: {
                    pv: {},
                    requireLogin: !0
                },
                coupon_share: {
                    pv: {
                        keys: ["share_code", "ownerID"]
                    },
                    pageSN: 10043,
                    keyParams: {
                        needTimeline: !0
                    },
                    pageName: "coupon",
                    requireLogin: !0
                },
                deal_made: {
                    pv: {},
                    requireLogin: !0
                },
                double11: {},
                download: {},
                android_download: {
                    pv: {
                        indiv: !0
                    }
                },
                android_broswer_download: {
                    pv: {
                        indiv: !0
                    }
                },
                faq: {
                    pv: {}
                },
                goods_comments: {
                    pv: {
                        keys: ["goods_id"]
                    },
                    pageSN: 10058
                },
                goods_express: {
                    pv: {
                        keys: ["order_sn", "goods_id", "tracking_number", "shipping_id"]
                    },
                    pageSN: 10007,
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "pdd_express",
                            version: "3.0.0"
                        },
                        ios: {
                            name: "pdd_express",
                            version: "2.18.0"
                        }
                    }
                },
                goods_skip: {
                    pv: {
                        keys: ["goods_id"]
                    }
                },
                login: {
                    pv: {}
                },
                lottery_list: {
                    pv: {
                        keys: ["lucky_id"]
                    },
                    pageSN: 10057
                },
                free_group_list: {
                    title: "免单幸运儿名单",
                    pv: {
                        keys: ["activity_id", "goods_id"]
                    }
                },
                setting: {
                    pv: {},
                    pageSN: 10134
                },
                setting_privacy: {
                    pv: {},
                    pageSN: 10166,
                    title: "拼小圈设置"
                },
                skip: {
                    pv: {}
                },
                suggestion: {
                    pv: {},
                    title: "常见问题"
                },
                terms: {
                    pv: {}
                },
                personal_feedback: {
                    pv: {},
                    title: "意见反馈",
                    pageSN: 10044,
                    native: {
                        android: {
                            name: "pdd_feedback_category",
                            version: "3.4.0"
                        },
                        ios: {
                            name: "pdd_feedback_category",
                            version: "3.4.0"
                        }
                    }
                },
                feedback_commit: {
                    pv: {
                        keys: [{
                            key: "type",
                            default: 1
                        }]
                    },
                    title: "意见反馈",
                    requireLogin: !0
                },
                qqoauth_callback: {},
                wboauth_callback: {},
                complaint: {
                    pv: {
                        keys: ["order_sn"]
                    },
                    pageName: "complaint_make",
                    requireLogin: !0,
                    pageSN: 10128
                },
                complaint_detail: {
                    pv: {
                        keys: ["after_sales_id", "order_sn"]
                    },
                    pageSN: 10045,
                    requireLogin: !0,
                    title: "退款/售后详情"
                },
                refund_trace: {
                    pv: {
                        keys: ["after_sales_id", "order_sn"]
                    },
                    pageSN: 10139,
                    title: "钱款去向"
                },
                service_complaint: {
                    pv: {},
                    title: "服务投诉"
                },
                choose_orders: {
                    pv: {
                        keys: ["type_id", "type_desc"]
                    },
                    requireLogin: !0,
                    native: {
                        android: {
                            name: "pdd_self_service_order_selection",
                            version: "3.28.0"
                        },
                        ios: {
                            name: "pdd_self_service_order_selection",
                            version: "3.28.0"
                        }
                    },
                    pageSN: 10171
                },
                questions: {
                    pv: {},
                    title: "常见问题",
                    pageSN: 10145
                },
                sub_questions: {
                    pv: {},
                    pageSN: 10138
                },
                solutions: {
                    pv: {},
                    title: "常见问题",
                    pageSN: 10143
                },
                self_service: {
                    pv: {},
                    pageSN: 10016,
                    title: "自助服务"
                },
                self_message: {
                    pv: {
                        keys: ["type_id"]
                    },
                    title: "自助服务",
                    native: {
                        android: {
                            name: "pdd_message_leaving",
                            version: "3.28.0"
                        },
                        ios: {
                            name: "pdd_message_leaving",
                            version: "3.28.0"
                        }
                    },
                    pageSN: 10179
                },
                self_message_progress: {
                    pv: {},
                    title: "自助服务进度查询",
                    pageSN: 10152
                },
                self_message_progress_detail: {
                    pv: {
                        keys: ["ticket_id"]
                    },
                    title: "自助服务进度查询",
                    pageSN: 10147
                },
                red_packet_question: {
                    pv: {},
                    pageSN: 10063,
                    title: "拼多多好友红包"
                },
                red_packet_answer: {
                    pv: {
                        keys: ["red_packet_sn"]
                    },
                    pageSN: 10064,
                    title: "拼多多好友红包"
                },
                spike_sellout: {
                    pv: {},
                    pageName: "seckill_no"
                },
                haitao_spike: {
                    pv: {},
                    pageName: "haitao_seckill"
                },
                haitao_spike_sellout: {
                    pv: {},
                    pageName: "haitao_seckill_no"
                },
                app_coupon_popup: {},
                subjects: {
                    pv: {
                        keys: ["subjects_id"]
                    },
                    pageSN: 10046,
                    native: {
                        android: {
                            name: "pdd_subjects",
                            version: "4.20.0"
                        },
                        ios: {
                            name: "pdd_subjects",
                            version: "4.20.0"
                        }
                    }
                },
                fruit: {
                    pv: {},
                    title: "拼好货"
                },
                economical_brand: {
                    pv: {},
                    title: "名品折扣",
                    pageSN: 10020,
                    native: {
                        android: {
                            name: "pdd_economical_brand",
                            version: "3.30.0"
                        },
                        ios: {
                            name: "pdd_economical_brand",
                            version: "3.30.0"
                        }
                    }
                },
                brand: {
                    pv: {
                        keys: ["subject_id"]
                    },
                    pageSN: 10021,
                    native: {
                        android: {
                            name: "pdd_brand",
                            version: "3.30.0"
                        },
                        ios: {
                            name: "pdd_brand",
                            version: "3.30.0"
                        }
                    }
                },
                flash_groups: {
                    pageSN: 10069
                },
                attendance: {
                    pageName: "signin",
                    pageSN: 10019
                },
                daily_bonus: {
                    pageName: "daily_bonus",
                    pageSN: 10083
                },
                rate_your_voice: {
                    pageName: "test_voice",
                    pageSN: 10066
                },
                new_year_coupon_square: {
                    title: "年货节领券专区"
                },
                new_year: {},
                express_complaint: {
                    pv: {},
                    pageSN: 10047,
                    title: "物流投诉",
                    requireLogin: !0
                },
                one_yuan_purchase: {
                    pv: {},
                    pageSN: 10055,
                    title: "一元团"
                },
                invite_user: {
                    pv: {},
                    pageSN: "10088"
                },
                jxtz_promo: {
                    pv: {}
                },
                jxtz_promo_venue: {
                    pv: {}
                },
                mid_year_promo_venue: {
                    pv: {}
                },
                april_new_home: {
                    pv: {},
                    title: "拼多多焕新家"
                },
                tuan_success_recommend: {
                    pv: {
                        keys: ["goods_id"]
                    },
                    pageSN: 10070,
                    title: "猜你喜欢"
                },
                coupon_newbee: {
                    pv: {
                        keys: ["coupon_id"]
                    },
                    title: "优惠券适用商品"
                },
                personal_profile: {
                    pv: {},
                    pageSN: 10006,
                    title: "我的资料",
                    native: {
                        android: {
                            name: "pdd_personal_profile",
                            version: "4.33.0"
                        },
                        ios: {
                            name: "pdd_personal_profile",
                            version: "4.33.0"
                        }
                    }
                },
                coupon_download: {
                    pv: {}
                },
                coupon_tzfree: {
                    pv: {}
                },
                coupon_newuser: {
                    pv: {},
                    pageSN: 10008
                },
                coupon_newuser_v2: {
                    pv: {
                        keys: ["event_sn"]
                    },
                    pageSN: 10008
                },
                sing_china_vote: {
                    pv: {},
                    pageSN: 10062
                },
                sing_china_vote_group: {
                    pv: {
                        keys: ["group_vote_id"]
                    },
                    pageSN: 10065
                },
                assist_free_coupon: {
                    pv: {},
                    pageSN: 10049
                },
                assist_free_coupon_orders: {
                    pv: {}
                },
                assist_free_coupon_download: {
                    pv: {
                        keys: ["share_uid", "goods_id", "token", "redirect"]
                    }
                },
                goods_push_recommend: {
                    pv: {
                        keys: ["goods_id", "plan"]
                    },
                    pageSN: 10080
                },
                commercial_middle: {
                    pv: {
                        keys: ["goods_id"]
                    },
                    pageSN: 10085
                },
                commercial_get_coupon: {
                    pv: {},
                    pageSN: "10099"
                },
                footprint: {
                    pv: {
                        keys: []
                    },
                    pageSN: 10048,
                    title: "历史浏览",
                    native: {
                        android: {
                            name: "pdd_footprint",
                            version: "4.0.0"
                        },
                        ios: {
                            name: "pdd_footprint",
                            version: "4.20.0"
                        }
                    }
                },
                detail: {
                    pv: {},
                    title: "商品详情"
                },
                mall_new_arrivals: {
                    pv: {},
                    title: "收藏店铺上新",
                    pageSN: 10018
                },
                deposit: {
                    pv: {},
                    title: "充值中心",
                    pageSN: 10089
                },
                promotion: {
                    pv: {},
                    pageSN: 10260,
                    pageName: "new_season"
                },
                promotion_subject: {
                    pv: {
                        keys: ["subject_id"]
                    },
                    pageSN: 10261,
                    pageName: "new_season_venue"
                },
                promotion_treasure: {
                    pv: {},
                    pageSN: 12133,
                    pageName: "treasure_box"
                },
                friends_batch_adds: {
                    pv: {},
                    pageSN: 10360,
                    pageName: "first_friends",
                    native: {
                        android: {
                            name: "pdd_first_time_recommendation",
                            version: "4.14.0"
                        }
                    }
                },
                lottery_refund_track: {
                    pv: {
                        keys: ["lucky_id"]
                    },
                    pageSN: 10107
                },
                express_complaint_submit: {
                    pv: {
                        keys: ["order_sn"]
                    },
                    pageSN: 10172
                },
                express_complaint_v2: {
                    pv: {
                        keys: ["order_sn"]
                    },
                    pageSN: 10127
                },
                transac_batch_checkout: {
                    pageSN: 13411,
                    pageName: "transac_batch_checkout"
                }
            }
        };
        function s(e, t) {
            "object" === (void 0 === t ? "undefined" : i()(t)) && (this.pageProperty = t),
            "string" != typeof e ? e && "object" === (void 0 === e ? "undefined" : i()(e)) && this.initByOpts(e) : this.initByUrl(e)
        }
        function c(e) {
            var t = {};
            return (e.split("#")[0].split("?")[1] || "").split("&").forEach(function(e) {
                var n = e.split("=")
                  , a = decodeURIComponent(n[0] || "")
                  , r = decodeURIComponent(n[1] || "");
                a && (t[a] = r || "")
            }),
            t
        }
        s.prototype.initByUrl = function(e, t) {
            if (e = e || ("undefined" != typeof location ? location.href : "")) {
                var n = c(e);
                this.pageELSN = n.page_el_sn || null,
                this.query = a.a.extend(c(e), t);
                for (var r = function(e) {
                    var t = e.split("?")[0].split("/");
                    return "/" + t[t.length - 1]
                }(e), i = r.slice(1).split(".")[0], s = 0; s < o.SpecialRegExp.length; s++) {
                    var l = o.SpecialRegExp[s];
                    if (r.match(l.regExp)) {
                        i = l.page;
                        break
                    }
                }
                "subject" === i && "spec99" === this.query.promotion_type && (i = "spec99"),
                this.initWithPageKey(i)
            }
        }
        ,
        s.prototype.initByOpts = function(e) {
            (e = e || {}).url ? this.initByUrl(e.url, e.query) : e.pageKey && this.initWithPageKey(e.pageKey)
        }
        ,
        s.prototype.initWithPageKey = function(e) {
            e = e || this.pageKey,
            this.pageKey = e;
            var t = a.a.extend(o.PageInfo[e] || {}, this.pageProperty || {});
            if (t || (t = {}),
            this.info = t,
            this.pageName = t.pageName || e,
            this.pageSN = t.pageSN || null,
            this.requireLogin = t.requireLogin || !1,
            this.title = t.title,
            this.tkShareClick = t.tkShareClick || !1,
            this.keyParams = t.keyParams || {},
            this.native = t.native || {},
            "undefined" != typeof window && window.rawData && window.rawData.pageID)
                this.pageID = window.rawData.pageID;
            else if (this.query && this.query.page_id)
                this.pageID = this.query.page_id;
            else {
                var n = this.pageName
                  , r = this.pageSN;
                n.match(/app_\w+_popup/) && (n = "index"),
                this.pageID = function(e, t, n) {
                    return [t || e || n || "", Date.now(), a.a.getRandomString(10)].join("_")
                }(n, r, e)
            }
            this.pvInfo = t.pv || {},
            e.match(/^app_\w+/) && (this.pvInfo.isAppModal = !0)
        }
        ,
        s.prototype.getPageName = function() {
            return this.pageName
        }
        ,
        s.prototype.getPageSN = function() {
            return this.pageSN
        }
        ,
        s.prototype.getPageID = function() {
            return this.pageID
        }
        ,
        s.prototype.updateQuery = function(e) {}
        ,
        s.prototype.getQuery = function() {
            return this.query
        }
        ,
        s.prototype.getAdQuery = function() {
            return {
                cid: this.query.cid,
                src: this.query.src,
                campaign: this.query.campaign
            }
        }
        ,
        s.prototype.getNativeQuery = function(e) {
            var t = this.getNativeInfo(e);
            if (!t)
                return this.query;
            var n = a.a.extend(this.query);
            if (t.queryMap)
                for (var r in t.queryMap)
                    if (t.queryMap.hasOwnProperty(r)) {
                        var i = t.queryMap[r];
                        n[r] && (n[i] = n[r])
                    }
            return n
        }
        ,
        s.prototype.setKeyParams = function(e) {
            for (var t in e)
                e.hasOwnProperty(t) && null == e[t] && delete e[t];
            this.keyParams = a.a.extend(this.keyParams, e)
        }
        ,
        s.prototype.getKeyParams = function() {
            return this.keyParams
        }
        ,
        s.prototype.getNativeInfo = function(e) {
            return this.native[e.toLowerCase()]
        }
        ,
        s.prototype.checkNativePageVersion = function(e, t) {
            var n = this.getNativeInfo(e);
            return !(!n || !n.version) && a.a.compareVersion(t, n.version) >= 0
        }
        ,
        s.prototype.getNativePageName = function(e) {
            var t = this.getNativeInfo(e);
            if (t)
                return t.name
        }
        ,
        s.prototype.getKeyParamsFromQuery = function() {
            var e = this.pvInfo.keys || []
              , t = {}
              , n = this.getQuery();
            return e.forEach(function(e) {
                var a = void 0
                  , r = void 0;
                "string" == typeof e ? r = n[a = e] : "object" === (void 0 === e ? "undefined" : i()(e)) && (a = e.key,
                r = n[a],
                e.mapping && e.mapping.forEach(function(e) {
                    null != n[e] && (r = n[e])
                }),
                null == r && null != e.default && (r = e.default)),
                null != a && null != r && (t[a] = r)
            }),
            this.setKeyParams(t),
            this.getKeyParams()
        }
        ,
        s.prototype.hasIndividualPV = function() {
            return this.pvInfo.indiv
        }
        ,
        s.prototype.isAppModal = function() {
            return this.pvInfo.isAppModal
        }
        ;
        var l = s
          , u = n("3OdE")
          , p = n("+qE3")
          , d = n("MCLT")
          , h = n.n(d)
          , f = n("Pn5d")
          , m = {
            SHOW: 0,
            HIDE: 1
        }
          , g = {
            WK_TRY_FRESH: 0
        }
          , _ = null;
        function v() {
            this.pageStatus = m.SHOW,
            this.maxSize = 0
        }
        h.a.inherits(v, p.EventEmitter),
        v.PageStatus = m,
        v.EventType = g,
        v.prototype.init = function(e) {
            var t = this;
            e = e || {},
            this.maxSize = e.maxSize || this.maxSize,
            this.setMaxListeners(this.maxSize),
            window && window.addEventListener("pageshow", function() {
                t.onPageShow()
            })
        }
        ,
        v.prototype.onPageShow = function() {
            this.pageStatus = m.SHOW,
            f.a.isWKWebView && this.emit(g.WK_TRY_FRESH)
        }
        ,
        v.prototype.onPageHide = function() {
            this.pageStatus = m.HIDE
        }
        ,
        v.getInstance = function() {
            return _ || (_ = new v),
            _
        }
        ;
        var S = v;
        n.d(t, "b", function() {
            return I
        });
        var y = u.a.constant.TrackingKeys;
        function A() {}
        function E(e) {
            e = e || {};
            var t = {}
              , n = !1;
            for (var a in e)
                if (e.hasOwnProperty(a) && (0 === a.indexOf("refer_") || 0 === a.indexOf("_ex_"))) {
                    var r = e[a];
                    r && (t[a] = r,
                    n = !0)
                }
            return n ? t : null
        }
        function C(e) {
            var t = [];
            for (var n in e = e || {})
                if (e.hasOwnProperty(n)) {
                    var a = e[n];
                    null != a && n && t.push([encodeURIComponent(n), encodeURIComponent(a)].join("="))
                }
            return t.join("&")
        }
        A.prototype.init = function(e, t) {
            if (t = t || {},
            !this.pageInfo && (e = ("undefined" != typeof location ? location.href : e) || "")) {
                this.pageInfo = new l(e,t.pageProperty);
                var n = void 0;
                if (this.pageInfo) {
                    var r = E(n = this.pageInfo.getQuery());
                    r && this.updateReferInfo(r)
                }
                if (S.getInstance().init(),
                this.backRefresh = S.getInstance(),
                t.isModuleVersion) {
                    var i = t.AppUtils;
                    if (this.pageInfo) {
                        var o = {
                            page_name: this.getPageName(),
                            page_id: this.getPageID(),
                            page_sn: this.getPageSN()
                        };
                        for (var s in n = n || {})
                            n.hasOwnProperty(s) && "refer" !== s.split("_")[0] && (o[s] = n[s]);
                        i.setPageContextForNative(o)
                    }
                    var c = this;
                    i.updateReferPageContext(function(e) {
                        c.getReferPageContextFromNative(e),
                        a.a.isFunc(t.callback) && t.callback()
                    }, function() {
                        a.a.isFunc(t.callback) && t.callback()
                    })
                } else
                    a.a.isFunc(t.callback) && t.callback()
            }
        }
        ,
        A.prototype.getPageInfo = function() {
            return this.pageInfo || this.init(),
            this.pageInfo
        }
        ,
        A.prototype.getQuery = function() {
            return this.pageInfo || this.init(),
            this.pageInfo.getQuery()
        }
        ,
        A.prototype.getParameters = function() {
            return this.getQuery()
        }
        ,
        A.prototype.getParameter = function(e) {
            return (this.getQuery() || {})[e]
        }
        ,
        A.prototype.getPageName = function() {
            return this.pageInfo ? this.pageInfo.getPageName() : ""
        }
        ,
        A.prototype.getPageSN = function() {
            return this.pageInfo ? this.pageInfo.getPageSN() : ""
        }
        ,
        A.prototype.getPageID = function() {
            return this.pageInfo ? this.pageInfo.getPageID() : ""
        }
        ,
        A.prototype.setKeyParams = function(e) {
            this.pageInfo && this.pageInfo.setKeyParams(e)
        }
        ,
        A.prototype.getKeyParams = function() {
            return this.pageInfo ? this.pageInfo.getKeyParams() : null
        }
        ,
        A.prototype.getKeyParamsFromQuery = function() {
            if (this.pageInfo)
                return this.pageInfo.getKeyParamsFromQuery()
        }
        ,
        A.prototype.updateReferInfo = function(e) {
            for (var t in e = e || {},
            this.referInfo || (this.referInfo = {}),
            e)
                if (e.hasOwnProperty(t)) {
                    var n = e[t];
                    t && n && ("refer" !== t.split("_")[0] && t.indexOf("_") > 0 ? t = ["refer", t].join("_") : 0 === t.indexOf("_") && (t = "refer_" + t.slice(4)),
                    this.referInfo[t] = n)
                }
        }
        ,
        A.prototype.getReferPageQuery = function() {
            if (!this.referInfo)
                return null;
            var e = {}
              , t = this;
            for (var n in y.ReferPageKeys.forEach(function(n) {
                t.referInfo[n] && (e[n] = t.referInfo[n])
            }),
            t.referInfo)
                n.indexOf("refer_") > -1 && (e[n] = t.referInfo[n]);
            return e
        }
        ,
        A.prototype.getReferPageID = function() {
            return this.referInfo ? this.referInfo.refer_page_id : null
        }
        ,
        A.prototype.getReferPageName = function() {
            return this.referInfo ? this.referInfo.refer_page_name : null
        }
        ,
        A.prototype.getReferPageSection = function() {
            return this.referInfo ? this.referInfo.refer_page_section : null
        }
        ,
        A.prototype.getReferPageElement = function() {
            return this.referInfo ? this.referInfo.refer_page_element : null
        }
        ,
        A.prototype.getReferPageQueryString = function() {
            return C(this.getReferPageQuery())
        }
        ,
        A.prototype.addReferPageQueryString = function(e) {
            var t = new l(e)
              , n = a.a.extend(t.getQuery(), this.getReferPageQuery());
            return [e.split("?")[0], C(n)].join("?")
        }
        ,
        A.prototype.addPageNameAsRefer = function(e) {
            var t = new l(e)
              , n = a.a.extend(t.getQuery(), {
                refer_page_name: this.getPageName()
            });
            return [e.split("?")[0], C(n)].join("?")
        }
        ,
        A.prototype.addPageAsRefer = function(e) {
            if (e) {
                var t = new l(e)
                  , n = {
                    refer_page_name: this.getPageName(),
                    refer_page_id: this.getPageID()
                }
                  , r = this.getPageSN();
                r && (n.refer_page_sn = r);
                var i = t.pageELSN || "";
                i && (n.refer_page_el_sn = i);
                var o = a.a.extend(t.getQuery(), n);
                return [e.split("?")[0], C(o)].join("?")
            }
        }
        ,
        A.prototype.addPageTransferParameters = function(e) {
            if (e) {
                var t = new l(e)
                  , n = {
                    refer_page_name: this.getPageName(),
                    refer_page_id: this.getPageID()
                }
                  , r = this.getPageSN();
                r && (n.refer_page_sn = r);
                var i = t.pageELSN || "";
                i && (n.refer_page_el_sn = i);
                var o = this.getExtendTransferParameters(!0)
                  , s = a.a.extend(t.getQuery(), n, o);
                return [e.split("?")[0], C(s)].join("?")
            }
        }
        ,
        A.prototype.getExtendTransferParameters = function(e) {
            var t = this.getQuery() || {}
              , n = {};
            for (var a in t)
                if (t.hasOwnProperty(a) && !n[a]) {
                    0 === a.indexOf("_x_") ? n[a] = t[a] : "xcx_trace_id" === a || "xcx_version" === a ? n[a] = t[a] : e && 0 === a.indexOf("_ex_") ? n[a.replace("_ex_", "_x_")] = t[a] : e && "msgid" === a ? n["_x_msgid"] = t[a] : e && "refer_share_id" === a && (n["_x_share_id"] = t[a])
                }
            return n
        }
        ,
        A.prototype.hasIndividualPV = function() {
            return this.pageInfo ? this.pageInfo.hasIndividualPV() : null
        }
        ,
        A.prototype.isAppModal = function() {
            return !!this.pageInfo && this.pageInfo.isAppModal()
        }
        ,
        A.prototype.getAdQuery = function() {
            return this.pageInfo ? this.pageInfo.getAdQuery() : ""
        }
        ,
        A.prototype.getPageInfoByUrl = function(e) {
            return e ? new l(e) : null
        }
        ,
        A.prototype.getPageContextFromNative = function(e) {}
        ,
        A.prototype.getReferPageContextFromNative = function(e) {
            this.setKeyParams(e),
            this.updateReferInfo(e)
        }
        ,
        A.prototype.getTransientReferPageParams = function(e) {
            var t = void 0
              , n = void 0;
            ("string" == typeof e ? n = e : e.url && (n = e.url),
            n) ? t = E(new l(n).getQuery()) : t = E(e);
            if (!t)
                return null;
            var a = {}
              , r = !1;
            for (var i in t)
                if (t.hasOwnProperty(i)) {
                    var o = t[i]
                      , s = i.slice(6);
                    if (!o || !s)
                        continue;
                    a[s] = o,
                    r = !0
                }
            return r ? a : null
        }
        ,
        A.prototype.getNativeInfo = function(e) {
            if (this.pageInfo)
                return this.pageInfo.getNativeInfo(e)
        }
        ,
        A.prototype.checkNativePageVersion = function(e, t) {
            if (this.pageInfo)
                return this.pageInfo.checkNativePageVersion(t)
        }
        ,
        A.prototype.getNativePageName = function(e) {
            if (this.pageInfo)
                return this.pageInfo.getNativePageName(e)
        }
        ;
        var b = {
            instance: null,
            getInstance: function() {
                return this.instance || (this.instance = new A),
                this.instance
            }
        };
        function I() {
            return b.getInstance().getPageID()
        }
        t.a = b
    },
    vMW4: function(e, t, n) {},
    wylq: function(e, t, n) {
        "use strict";
        var a = [].concat([/api\/tyrion\/.+/], [/api\/daenerys\/.+/], ["home_operations", "operations", "api/fiora/v2/home_operations", /operation\/\d+\/groups/, /v2\/operation\/\d+\/groups/, /v3\/operation\/\d+\/groups/, /v4\/operation\/\d+\/groups/, "search", "search_hotquery", "search_hotquery/hotquery_nearby", "search_suggest", /api\/search\/.+/], ["v2/price_range_goods", "v2/above_price_lis", "recommendation/free_try_coupon", "recommendation/coupon", "recommendation/coupon_push", "recommendation/coupon_expire", /api\/roewe\/.+/], [/api\/barrow\/.+/], ["recommendation", "rec_order_list", "recommendation/express", "recommendation/favorite", "recommendation/mall", "recommendation/industry_push", "recommendation/index_sign", /api\/tesla\/.+/], [/api\/porsche\/.+/], [/api\/byd\/.+/], [/api\/targaryen\/.+/], [/api\/jade\/.+/]);
        function r(e) {
            return a.indexOf(e) > -1 || a.some(function(t) {
                if (t.test && t.test(e))
                    return !0
            })
        }
        n.d(t, "a", function() {
            return r
        })
    },
    x9OC: function(e, t, n) {
        "use strict";
        t.a = {
            EventType: {
                DEFAULT: 0,
                LUCKY_DRAW: 1,
                SPIKE: 2,
                TZMD: 3,
                GET_EXTRA_FOR_FREE: 4,
                SUPER_SPIKE: 5,
                NEW_USER_GROUP: 6,
                FREE_TRIAL: 7,
                CAPITAL_GIFT: 8,
                CAPITAL_GIFT_LOTTERY: 9,
                TZYY: 10,
                DEPOSITE_GROUP: 11,
                MULTIPLY_GOODS_DISCOUNT: 12,
                LIMITED_TIME_FREE: 13,
                THOUSAND_PEOPLE_GROUP: 14,
                DUODUO_JINBAO: 15,
                LIMITED_TIME_DISCOUNT: 16,
                APP_NEWER_JOIN_GROUP: 17,
                LIMITED_QUANTITY_DISCOUNT: 18,
                WELFARE: 19,
                LUCKY_DRAW_MUST_WIN: 20,
                ACT_FREE_GROUP: 21,
                SIGN_IN: 23,
                MONTHLY_MOBILE_FARE: 24
            },
            GoodsType: {
                DEFAULT: 1,
                IMPORTS: 2,
                OVERSEAS_TRANSSHIP: 3,
                OVERSEAS_DM: 4,
                MOBILE_DATA: 5,
                MOBILE_FARE: 6,
                TRADE_COUPON: 7,
                QQ: 8,
                GAS_CARD: 9,
                COMPENSATION: 10,
                WECHAT_RED_ENVELOPE: 11,
                SIGN_IN_BONUS: 12,
                AUDIO_VISUAL_MEMBER: 16
            },
            CategoriesType: {
                CHARGE_CENTER: 81,
                VIP_CHARGE: 3672
            }
        }
    },
    xFnu: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return s
        });
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("4d7F")
          , o = n.n(i);
        function s(e, t) {
            return new o.a(function(n, a) {
                var i = document.createElement("script");
                i.type = "text/javascript",
                i.onload = function(e) {
                    document.body.removeChild(i),
                    n(e)
                }
                ,
                i.onerror = function(e) {
                    document.body.removeChild(i),
                    a(e)
                }
                ,
                t && r()(t).forEach(function(e) {
                    return i.setAttribute(e, t[e])
                }),
                i.src = e,
                document.body.appendChild(i)
            }
            )
        }
    },
    xJ31: function(e, t, n) {
        "use strict";
        n.d(t, "a", function() {
            return r
        });
        var a = function() {
            for (var e = [], t = void 0, n = 0; n < 256; n++) {
                t = n;
                for (var a = 0; a < 8; a++)
                    t = 1 & t ? 3988292384 ^ t >>> 1 : t >>> 1;
                e[n] = t
            }
            return e
        }();
        function r(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            e = function(e) {
                for (var t = "", n = 0; n < e.length; n++) {
                    var a = e.charCodeAt(n);
                    a < 128 ? t += String.fromCharCode(a) : a < 2048 ? t += String.fromCharCode(192 | a >> 6) + String.fromCharCode(128 | 63 & a) : a < 55296 || a >= 57344 ? t += String.fromCharCode(224 | a >> 12) + String.fromCharCode(128 | a >> 6 & 63) + String.fromCharCode(128 | 63 & a) : (a = 65536 + ((1023 & a) << 10 | 1023 & e.charCodeAt(++n)),
                    t += String.fromCharCode(240 | a >> 18) + String.fromCharCode(128 | a >> 12 & 63) + String.fromCharCode(128 | a >> 6 & 63) + String.fromCharCode(128 | 63 & a))
                }
                return t
            }(e),
            t ^= -1;
            for (var n = 0; n < e.length; n++)
                t = t >>> 8 ^ a[255 & (t ^ e.charCodeAt(n))];
            return (-1 ^ t) >>> 0
        }
    },
    xT7C: function(e, t, n) {},
    xnWZ: function(e, t, n) {
        "use strict";
        var a = n("xFnu")
          , r = n("b5fu");
        function i(e, t) {
            var n = {
                Unknown: "unknown",
                IOS: "ios",
                MaJiaBaoAndroid: "mjtAndroid",
                Android: "android",
                PDDTinyAndorid: "tinyAndroid",
                WeChat: "wechat",
                Weibo: "weibo",
                QQ: "qq",
                WxApp: "wxapp",
                QQApp: "qqapp"
            };
            function a(e, t) {
                for (var n = function(e) {
                    var t = [];
                    return null == e || e.length <= 0 ? t : (e.split(".").forEach(function(e) {
                        t.push(parseInt(e, 10) || 0)
                    }),
                    t)
                }, a = n(e), r = n(t), i = Math.max(a.length, r.length), o = 0; o < i; ++o) {
                    var s = a[o] || 0
                      , c = r[o] || 0;
                    if (s !== c)
                        return s - c
                }
                return 0
            }
            function i(t) {
                var n = "phh_" + t + "_version/"
                  , a = e.toLowerCase()
                  , r = a.indexOf(n);
                if (r < 0)
                    return null;
                var i = a.indexOf(" ", r);
                return i < 0 && (i = a.length),
                a.substring(r + n.length, i)
            }
            return n.launchAppVersion = "3.13.0",
            n.isModuleVersion = !1,
            n.isNativeChatVersion = !1,
            n.isNativeLoginVersion = !1,
            n.isNativeTabBarVersion = !1,
            n.isNativeLogVersion = !1,
            n.isNativeIndexVersion = !1,
            n.isNativeUpdateVersion = !1,
            n.isNativeMallPageVersion = !1,
            n.isNativeImageViewerVersion = !1,
            n.isNativeQQPayVersion = !1,
            n.isNativeOrdersPageVersion = !1,
            n.isAliPayDirectDebitVersion = !1,
            n.isPddPushSocketVersion = !1,
            n.isNativeSubjectsPageVersion = !1,
            n.isPhotoDisabledVersion = !1,
            n.isNativeContactVersion = !1,
            n.isNativeNewContactVersion = !1,
            n.isNativeContactAuthorityVersion = !1,
            n.isGroupAudioRecordVersion = !1,
            n.isTakeCouponAfterCommentVersion = !1,
            n.isNativeFriendsVersion = !1,
            n.isIOSShareUninstallNotifition = !1,
            n.isSupportAudioMsgVersion = !1,
            n.isGroupFastBackVersion = !1,
            n.isUrgeShipmentVersion = !1,
            n.isGroupShareImageVersion = !1,
            n.isShowHUDVersion = !1,
            n.isIOSCompressShareImage = !1,
            n.isTakeCouponInCommentPage = !1,
            n.isCouponGroupShare = !1,
            n.isNewOrderStatusVersion = !1,
            n.isHBInstallmentPayVersion = !1,
            n.isNewGroupFastBackVersion = !1,
            n.isSupportSetTitleAnimation = !1,
            n.isUpdateTimelineOrderStatusNotification = !1,
            n.isPlayAudioWithSystemVol = !1,
            n.isNoHaitaoVersion = !1,
            n.isPlayAudioWithSettleVol = !1,
            n.isPDDTimelineFeedDeleteNotification = !1,
            n.isNativeSpikeRemindVersion = !1,
            n.isNativeSpikeCalendardVersion = !1,
            n.isSpikeNoticeUnionVersion = !1,
            n.isHorizontalScrollVersion = !1,
            n.isShowAddressCantReceiveVersion = !1,
            n.isEletricShowNativeTab = !1,
            n.isSupportNativeLog = !1,
            n.isSupportCheckWebviewInTab = !1,
            n.isSupportCheckWebviewInScreen = !1,
            n.isSupportCheckNotify = !1,
            n.isUrmFastbackVersion = !1,
            n.isMergeLogReport = !1,
            n.isUrmJSNavigationVersion = !1,
            n.IOSSystemVersion = function() {
                var t = e;
                return t.match(/iphone|ipad|ipod/i) ? function(e) {
                    var n = t.match(/os (\d+)_(\d+)_?(\d+)?/i);
                    return "[object Array]" !== Object.prototype.toString.call(n) || n.length < 4 ? "" : [n[1], n[2], n[3]].map(function(e) {
                        return e ? parseInt(e, 10) : 0
                    }).join(".")
                }() : ""
            }(),
            n.AndroidSystemVersion = function() {
                var t = e;
                return t.match(/Android/i) ? function(e) {
                    var n = t.match(/Android (\d+).?(\d+)?.?(\d+)?/i);
                    return "[object Array]" !== Object.prototype.toString.call(n) || n.length < 4 ? "" : [n[1], n[2], n[3]].map(function(e) {
                        return e ? parseInt(e, 10) : 0
                    }).join(".")
                }() : ""
            }(),
            n.Current = function() {
                var o = e;
                if (n.isMobile = o.match(/Android|webOS|iPhone|iPad|iPod/i),
                null != o.match(/phh_ios_version/i)) {
                    var s = i(n.IOS);
                    return n.isModuleVersion = a(s, "1.1.2") > 0,
                    n.isNativeChatVersion = a(s, "2.0.5") > 0,
                    n.isNativeLoginVersion = a(s, "2.0.8") > 0,
                    n.isNativeTabBarVersion = a(s, "2.0.8") > 0,
                    n.isNativeLogVersion = a(s, "2.0.8") > 0,
                    n.isNativeUpdateVersion = a(s, "2.0.9") > 0,
                    n.isNativeIndexVersion = a(s, "2.1.0") > 0,
                    n.isNativeMallPageVersion = a(s, "2.1.0") > 0,
                    n.isNativeImageViewerVersion = a(s, "2.1.3") > 0,
                    n.isNativeAddressPageVersion = a(s, "2.1.4") >= 0,
                    n.isNativeBridgeCallbackVersion = a(s, "2.1.8") >= 0,
                    n.isNativeSubjectPageVersion = a(s, "2.1.6") >= 0,
                    n.isNativeQQPayVersion = a(s, "2.8.0") > 0,
                    n.isNativeOrdersPageVersion = a(s, "2.14.0") >= 0,
                    n.isAliPayDirectDebitVersion = a(s, "3.2.0") >= 0,
                    n.isShareButtonV2 = a(s, "2.7.0") >= 0,
                    n.isPddPushSocketVersion = a(s, "2.6.0") >= 0,
                    n.isNativeSubjectsPageVersion = a(s, "3.15.0") >= 0,
                    n.isNativeContactVersion = a(s, "3.17.0") >= 0,
                    n.isNativeNewContactVersion = a(s, "4.14.0") >= 0,
                    n.isNativeContactAuthorityVersion = a(s, "4.16.0") >= 0,
                    n.isGroupAudioRecordVersion = a(s, "3.19.0") >= 0,
                    n.isNativeFriendsVersion = a(s, "3.42.0") >= 0,
                    n.isTakeCouponAfterCommentVersion = a(s, "3.20.0") >= 0 && a(s, "3.40.0") < 0,
                    n.isTakeCouponInCommentPage = a(s, "3.23.0") >= 0 && a(s, "3.40.0") < 0,
                    n.isMergeLogReport = a(s, "4.33.0") >= 0,
                    n.isIOSShareUninstallNotifition = a(s, "3.28.0") > 0,
                    n.isNewOrderStatusVersion = a(s, "3.34.0") >= 0,
                    n.isNoHaitaoVersion = a(s, "3.38.0") >= 0,
                    n.isHBInstallmentPayVersion = a(s, "3.65.0") >= 0,
                    n.isUrgeShipmentVersion = a(s, "3.40.0") >= 0,
                    n.isSupportAudioMsgVersion = a(s, "3.31.0") >= 0,
                    n.isIOSCompressShareImage = a(s, "3.41.0") >= 0,
                    n.isCouponGroupShare = a(s, "3.42.0") >= 0,
                    n.isSupportApplePay = a(s, "3.43.0") >= 0,
                    n.isModifyAddressVersion = a(s, "3.44.0") >= 0,
                    n.isGroupFastBackVersion = a(s, "3.48.0") >= 0,
                    n.isShowHUDVersion = a(s, "3.51.0") >= 0,
                    n.isGroupShareImageVersion = a(s, "3.52.0") >= 0,
                    n.isModifyBackgroundVersion = a(s, "3.52.0") >= 0,
                    n.isOrderNotWinLotteryVersion = a(s, "3.46.0") >= 0,
                    n.isNewGroupFastBackVersion = a(s, "3.61.0") >= 0,
                    n.isSupportSetTitleAnimation = a(s, "4.4.0") >= 0,
                    n.isUpdateTimelineOrderStatusNotification = a(s, "4.13.0") >= 0,
                    n.isPlayAudioWithSystemVol = a(s, "4.8.0") >= 0,
                    n.isSettingPrivacyVersion = a(s, "3.49.0") >= 0,
                    n.isTimelineDetailVersion = a(s, "3.54.0") >= 0,
                    n.isBarrageVersion = a(s, "3.57.0") >= 0,
                    n.isOrderCheckoutRefGroupVersion = a(s, "4.2.0") >= 0,
                    n.isPlayAudioWithSettleVol = a(s, "4.11.0") >= 0,
                    n.isPDDTimelineFeedDeleteNotification = a(s, "4.12.0") >= 0,
                    n.isPayWechatDirectStatusVersion = a(s, "4.14.0") >= 0,
                    n.isNativeSpikeRemindVersion = a(s, "3.40.0") >= 0,
                    n.isSpikeNoticeUnionVersion = a(s, "4.26.0") >= 0,
                    n.isNativeSpikeCalendardVersion = a(s, "4.25.0") >= 0,
                    n.isModuleRequestTimeout = a(s, "4.18.0") >= 0,
                    n.isShowAddressCantReceiveVersion = a(s, "4.19.0") >= 0,
                    n.isEletricShowNativeTab = a(s, "4.26.0") >= 0,
                    n.isSupportNativeLog = a(s, "4.22.0") >= 0,
                    n.isSupportCheckWebviewInTab = a(s, "4.26.0") >= 0,
                    n.isSupportCheckWebviewInScreen = a(s, "4.27.0") >= 0,
                    n.isUrmFastbackVersion = a(s, "4.39.0") >= 0,
                    n.isUrmJSNavigationVersion = a(s, "4.40.0") >= 0,
                    n.IOS
                }
                if (null != o.match(/phh_android_version/i)) {
                    if (o.indexOf("app_type/tiny") > -1)
                        return n.PDDTinyAndorid;
                    var c = i(n.Android);
                    return n.isModuleVersion = a(c, "1.1.2") > 0,
                    n.isNativeChatVersion = a(c, "1.2.2") > 0,
                    n.isNativeLoginVersion = a(c, "1.2.2") > 0,
                    n.isNativeTabBarVersion = a(c, "1.2.2") > 0,
                    n.isNativeIndexVersion = a(c, "1.2.5") > 0,
                    n.isNativeUpdateVersion = a(c, "1.3.0") > 0,
                    n.isNativeMallPageVersion = a(c, "1.3.0") > 0,
                    n.isNativeAddressPageVersion = a(c, "1.3.1") >= 0,
                    n.isNativeImageViewerVersion = a(c, "1.4.0") >= 0,
                    n.isNativeSubjectPageVersion = a(c, "1.3.2") >= 0,
                    n.isNativeQQPayVersion = a(c, "1.9.0") > 0,
                    n.isNativeOrdersPageVersion = a(c, "2.6.0") >= 0,
                    n.isAliPayDirectDebitVersion = a(c, "3.2.0") >= 0,
                    n.isShareButtonV2 = a(c, "1.7.0") >= 0,
                    n.isNativeSubjectsPageVersion = a(c, "3.15.0") >= 0,
                    n.isPhotoDisabledVersion = ["1.2.6", "1.2.7", "1.2.8"].indexOf(c) >= 0,
                    n.isNativeContactVersion = a(c, "3.17.0") >= 0,
                    n.isNativeNewContactVersion = a(c, "4.14.0") >= 0,
                    n.isNativeContactAuthorityVersion = a(c, "4.15.0") >= 0,
                    n.isGroupAudioRecordVersion = a(c, "3.19.0") >= 0,
                    n.isTakeCouponInCommentPage = a(c, "3.23.0") >= 0 && a(c, "3.40.0") < 0,
                    n.isNativeFriendsVersion = a(c, "3.42.0") >= 0,
                    n.isTakeCouponAfterCommentVersion = a(c, "3.20.0") >= 0 && a(c, "3.40.0") < 0,
                    n.isMergeLogReport = a(c, "4.45.0") >= 0,
                    n.isNewOrderStatusVersion = a(c, "3.34.0") >= 0,
                    n.isNoHaitaoVersion = a(c, "3.38.0") >= 0,
                    n.isHBInstallmentPayVersion = a(c, "3.65.0") >= 0,
                    n.isUrgeShipmentVersion = a(c, "3.40.0") >= 0,
                    n.isSupportAudioMsgVersion = a(c, "3.31.0") >= 0,
                    n.isCouponGroupShare = a(c, "3.43.0") >= 0,
                    n.isModifyAddressVersion = a(c, "3.44.0") >= 0,
                    n.isGroupFastBackVersion = a(c, "3.48.0") >= 0,
                    n.isShowHUDVersion = a(c, "3.51.0") >= 0,
                    n.isGroupShareImageVersion = a(c, "3.52.0") >= 0,
                    n.isModifyBackgroundVersion = a(c, "3.52.0") >= 0,
                    n.isOrderNotWinLotteryVersion = a(c, "3.46.0") >= 0,
                    n.isNewGroupFastBackVersion = a(c, "3.61.0") >= 0,
                    n.isSupportSetTitleAnimation = a(c, "4.4.0") >= 0,
                    n.isUpdateTimelineOrderStatusNotification = a(c, "4.13.0") >= 0,
                    n.isPlayAudioWithSystemVol = a(c, "4.8.0") >= 0,
                    n.isSettingPrivacyVersion = a(c, "3.49.0") >= 0,
                    n.isTimelineDetailVersion = a(c, "3.54.0") >= 0,
                    n.isBarrageVersion = a(c, "3.57.0") >= 0,
                    n.isOrderCheckoutRefGroupVersion = a(c, "4.2.0") >= 0,
                    n.isPlayAudioWithSettleVol = a(c, "4.11.0") >= 0,
                    n.isPDDTimelineFeedDeleteNotification = a(c, "4.12.0") >= 0,
                    n.isPayWechatDirectStatusVersion = a(c, "4.14.0") >= 0,
                    n.isNativeSpikeRemindVersion = a(c, "3.2.0") >= 0,
                    n.isNativeSpikeCalendardVersion = !1,
                    n.isSpikeNoticeUnionVersion = a(c, "4.26.0") >= 0,
                    n.isHorizontalScrollVersion = a(c, "4.18.0") >= 0,
                    n.isModuleRequestTimeout = a(c, "4.18.0") >= 0,
                    n.isShowAddressCantReceiveVersion = a(c, "4.19.0") >= 0,
                    n.isEletricShowNativeTab = a(c, "4.26.0") >= 0,
                    n.isSupportNativeLog = a(c, "4.23.0") >= 0,
                    n.isSupportCheckWebviewInTab = a(c, "4.20.0") >= 0,
                    n.isSupportCheckWebviewInScreen = a(c, "4.27.0") >= 0,
                    n.isSupportCheckNotify = a(c, "4.27.1") >= 0,
                    n.isUrmFastbackVersion = a(c, "4.39.0") >= 0,
                    n.isUrmJSNavigationVersion = a(c, "4.26.0") >= 0,
                    n.Android
                }
                if (null != o.match(/MicroMessenger/i)) {
                    var l = r.a.getWechatVersion(o);
                    return n.wechatVersion = l,
                    n.isSupportHistoryAPI = a(l, "6.5.1") > 0,
                    "app.yangkeduo.com" === t ? void (t = "mobile.yangkeduo.com") : function(e) {
                        return null != e.match(/miniprogram|miniProgram/i) || "undefined" != typeof window && "miniprogram" === window.__wxjs_environment
                    }(o) ? n.WxApp : n.WeChat
                }
                return null != o.match(/Weibo/i) ? n.Weibo : function(e) {
                    return null != e.match(/QQ\//i) && null != e.match(/miniprogram/i)
                }(o) ? n.QQApp : null != o.match(/(QQ\/[\d\.]+\s+)|Qzone/i) ? ("app.yangkeduo.com" === t && (t = "mobile.yangkeduo.com"),
                n.QQ) : null != o.match(/mjt_version/i) ? n.MaJiaBaoAndroid : n.Unknown
            }(),
            n.WeChatAndroid = "wechat_android",
            n.WeChatIOS = "wechat_ios",
            n.WeChatUnknown = "wechat_unknown",
            n.compareVersion = a,
            n.isMinVersionSatisfied = function(e) {
                var t = e.androidNativeMinVersion
                  , r = e.iosNativeMinVersion;
                return {
                    isSatisfied: n.Current === n.Android ? !t || a(i(n.Android), t) >= 0 : n.Current !== n.IOS || (!r || a(i(n.IOS), r) >= 0),
                    platform: n.Current
                }
            }
            ,
            n.WeChatCurrent = function() {
                if (n.Current !== n.WeChat)
                    return null;
                var t = e;
                return -1 != (t = t.toUpperCase()).indexOf("ANDROID") ? n.WeChatAndroid : -1 != t.indexOf("IPHONE") || -1 != t.indexOf("IPAD") || -1 != t.indexOf("ITOUCH") ? n.WeChatIOS : n.WeChatUnknown
            }(),
            n
        }
        var o = i(window.navigator.userAgent);
        o.Current === o.QQ ? (Object(a.a)("https://mp.gtimg.cn/open/js/openApi.js", {
            crossOrigin: "anonymous"
        }),
        Object(a.a)("https://open.mobile.qq.com/sdk/qqapi.wk.js?_bid=152")) : o.Current === o.QQApp ? n("R8Tx") : n("XUo1");
        var s = o
          , c = n("Pn5d")
          , l = n("SJUw")
          , u = n.n(l);
        n.d(t, "a", function() {
            return d
        });
        var p = {};
        function d(e, t) {
            var n = (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null) || i(e, t);
            return n.isPureWeChatPlatform = function() {
                return n.Current === n.WeChat
            }
            ,
            n.isWeChatMiniProgram = function() {
                return n.Current === n.WxApp
            }
            ,
            n.isWeChatPlatform = function() {
                return n.Current === n.WeChat || n.Current === n.WxApp
            }
            ,
            n.isWeiboPlatform = function() {
                return n.Current === n.Weibo
            }
            ,
            n.isPureQQPlatform = function() {
                return n.Current === n.QQ
            }
            ,
            n.isQQPlatform = function() {
                return n.Current === n.QQ || n.Current === n.QQApp
            }
            ,
            n.isQQMiniProgram = function() {
                return n.Current === n.QQApp
            }
            ,
            n.isNativePlatform = function() {
                return n.Current === n.IOS || n.Current === n.Android
            }
            ,
            n.isTinyNativePlatform = function() {
                return n.Current === n.PDDTinyAndorid
            }
            ,
            n.isEmbeddedBrowser = function() {
                return n.isWeChatPlatform() || n.isWeiboPlatform() || n.isQQPlatform()
            }
            ,
            n.isMobileBrowser = function() {
                return n.isMobile
            }
            ,
            n.isAndroidWeChatPlatform = function() {
                return n.isWeChatPlatform() && n.WeChatCurrent === n.WeChatAndroid
            }
            ,
            n.isIOSWeChatPlatform = function() {
                return n.isWeChatPlatform() && n.WeChatCurrent === n.WeChatIOS
            }
            ,
            n.isQQPayAvailable = function() {
                return n.isNativeQQPayVersion || n.isQQPlatform()
            }
            ,
            n.isWeChatPayAvailable = function() {
                return n.isNativePlatform() || n.isWeChatPlatform() || n.isQQPlatform() || !n.isEmbeddedBrowser() && n.isMobileBrowser()
            }
            ,
            n.isAliPayAvailable = function() {
                var e = n.getAppVersion();
                return !n.isWeChatPlatform() && !n.isQQPlatform() && (!(n.Current === n.IOS && r.a.compareVersion(e, "1.0.7") < 0) && !(n.Current === n.Android && r.a.compareVersion(e, "1.0.4") < 0))
            }
            ,
            n.isAndroidSupportWeChatSessionImage = function() {
                var e = n.getAppVersion();
                return n.Current === n.IOS || n.Current === n.Android && r.a.compareVersion(e, "3.29.0") > 0
            }
            ,
            n.isAndroidMaskSpinnerVersion = function() {
                var e = n.getAppVersion();
                return n.Current === n.Android && r.a.compareVersion(e, "3.38.0") >= 0
            }
            ,
            n.getAppVersion = function() {
                var e = [n.Android, n.PDDTinyAndorid].indexOf(n.Current) > -1 ? n.Android : n.Current
                  , t = r.a.getValueFromUserAgent("phh_" + e + "_version/");
                return null == t && (t = ""),
                t
            }
            ,
            n.isShowSMAlertPlatform = function() {
                return !!this.isIOSWeChatPlatform() || !!(this.isAndroidWeChatPlatform() && r.a.compareVersion(r.a.getWechatVersion(), "6.5.6") >= 0)
            }
            ,
            n.isSupportWechatFloatingWindow = function() {
                var e = n.wechatVersion;
                return !!e && r.a.compareVersion(e, "6.6.7") >= 0
            }
            ,
            n.isCallNativeNotification = function() {
                if (!n.isNativePlatform())
                    return !1;
                if (n.Current === n.IOS)
                    return !0;
                if (!n.isSupportCheckNotify)
                    return !1;
                var e = u.a.callNative && u.a.callNative("AMUserNotification", "checkNotify", {});
                return !!(e && e.data && e.data.is_enabled)
            }
            ,
            n
        }
        var h = d(window.navigator.userAgent, location.hostname, s);
        h.isIOSWeChatUIWebView = function() {
            return h.isIOSWeChatPlatform() && !c.a.isWKWebView
        }
        ,
        h.isComponentPackageEnv = function() {
            return !(location.protocol.indexOf("http") > -1)
        }
        ,
        p = h;
        t.b = p
    },
    yT0K: function(e, t, n) {},
    zRS3: function(e, t, n) {
        "use strict";
        var a = n("GQeE")
          , r = n.n(a)
          , i = n("4d7F")
          , o = n.n(i)
          , s = n("P2sY")
          , c = n.n(s)
          , l = n("iCc5")
          , u = n.n(l)
          , p = n("u16y")
          , d = n("b5fu")
          , h = n("tWR7")
          , f = {
            DEFAULT: 0,
            WECHAT_SESSION: 1,
            WECHAT_TIMELINE: 2,
            WEIBO: 3,
            QQ_CHAT_SESSION: 4,
            QQ_ZONE: 5,
            TENCENT_WEIBO: 6,
            WECHAT_SESSION_APP: 7,
            WECHAT_TIMELINE_IMAGE: 8,
            WECHAT_TIMELINE_IMAGE_WITH_NO_SDK: 9,
            WECHAT_SESSION_IMAGE: 10,
            QQ_CHAT_SESSION_IMAGE: 11,
            QQ_ZONE_IMAGE: 12,
            WEIBO_IMAGE: 13,
            WECHAT_TIMELINE_IMAGES: 15,
            WECHAT_SESSION_TEXT_WITH_NO_SDK: 16,
            WECHAT_SESSION_TEXT: 17,
            IOS_SYSTEM_SHARE_CARD: 18,
            WECHAT_SESSION_IMAGE_WITH_NO_SDK: 19,
            WECHAT_SESSION_IMAGES_WITH_NO_SDK: 20,
            WECHAT_TIMELINE_TEXT: 21,
            SHARE_IMAGE_PASSIVELY: 22,
            COPY_LINK: 23,
            WECHAT_SESSION_CARD_WITH_NO_SDK: 9996,
            WECHAT_TIMELINE_CARD_WITH_NO_SDK: 9997,
            FRIENDS: 9998,
            WECHAT_BIG_IMAGE: 9999
        }
          , m = {
            DEFAULT: 0,
            ON_SHARE_TRIGGER: 1,
            ON_SHARE_COMPLETED: 2,
            SDK_INIT_FAILED: 3,
            ON_SHARE_BUTTON_CLICKED: 4,
            ON_SHARE_PREPARE: 5,
            ON_SDK_READY: 6,
            ON_SHARE_INTERRUPT: 7,
            SHARE_LIMIT_LOAD_FAIL: 8,
            PERFORM_LOG_FAILED: 9,
            SHARE_REACH_LIMIT: 10
        }
          , g = n("xnWZ")
          , _ = n("FYw3")
          , v = n.n(_)
          , S = n("mRg0")
          , y = n.n(S)
          , A = n("SJUw")
          , E = n.n(A)
          , C = n("EhKJ")
          , b = n("+qE3")
          , I = {
            DEFAULT: 0,
            SHARE_PARAMS_NOT_VALID: 1,
            SHARE_TYPE_DISABLED: 2,
            SHARE_TYPE_NOT_FOUND: 3,
            SHARE_ACTION_DISABLE: 4,
            SHARE_STATUS_ILLEGAL: 5,
            SHARE_NOT_SUPPORTED: 6,
            SHARE_LIMITER_NOT_INIT: 7
        }
          , T = function e() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            u()(this, e),
            this.errorCode = t.errorCode || I.DEFAULT,
            this.message = t.message || ""
        };
        T.create = function(e) {
            return new T({
                errorCode: e
            })
        }
        ,
        T.ShareErrorCode = I;
        var w = T
          , N = n("14Xm")
          , k = n.n(N)
          , R = n("D3Ub")
          , P = n.n(R)
          , D = {
            DEFAULT: 0,
            REDIRECT: 1,
            SERVER_DOMAIN: 2,
            SERVER_CONTROL: 3,
            SERVER_SHORT_URL: 4,
            RAW: 5,
            SERVER_TINY_DOMAIN: 6,
            SERVER_DOMAIN_BASE64: 7,
            DOMAIN_REPLACE: 8,
            MAGIC_TRACE: 9,
            MAGIC_TRACE_DYNAMIC: 10
        };
        function L(e) {
            return [D.SERVER_CONTROL, D.SERVER_TINY_DOMAIN, D.SERVER_DOMAIN_BASE64, D.DOMAIN_REPLACE].indexOf(e) >= 0
        }
        var O = D
          , M = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
                u()(this, e),
                this.hostname = "",
                this.origin = "",
                this.pagename = "",
                this.pathname = "",
                this.port = 0,
                this.protocol = "",
                this.query = {},
                this.search = "",
                this.hashTag = "",
                this.parseURL(t)
            }
            return e.prototype.parseURL = function(e) {
                var t = e.split("#")
                  , n = t[0] || "";
                this.hashTag = t[1] || "";
                var a = n.split("?")
                  , r = a[0] || ""
                  , i = a[1] || "";
                this.search = "?" + i,
                this.query = (i.split("&") || []).reduce(function(e) {
                    var t = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "").split("=")
                      , n = void 0
                      , a = void 0;
                    try {
                        n = decodeURIComponent(t[0] || ""),
                        a = decodeURIComponent(t[1] || "")
                    } catch (e) {
                        n = ""
                    }
                    return n && (e[n] = a),
                    e
                }, {});
                var o = r.match(/^([a-zA-Z]+\:)\/\//) || [];
                this.protocol = o[1] || "";
                o[0] && (r = r.replace(o[0], ""));
                var s = r.match(/^((:?[a-zA-Z0-9](:?[a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6})(\:\d+)?\//) || []
                  , c = (s[0] || "").replace(/\//g, "").split(":")
                  , l = c[0]
                  , u = c[1];
                this.hostname = l,
                this.port = parseInt(u || 0, 10),
                s[0] && (r = r.replace(s[0], "")),
                this.protocol && this.hostname && (this.origin = this.protocol + "//" + this.hostname),
                this.pathname = "/" + r.replace(/^\//, "");
                var p = r.match(/\/?(\w+\.html)$/) || [];
                this.pagename = p[1] || ""
            }
            ,
            e
        }()
          , U = "undefined" != typeof window;
        function W() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return e.match(/^http\:?/) ? e : g.b.isModuleVersion || !U ? "http://" + e : location.protocol ? location.protocol + "//" + e : void 0
        }
        var x = {
            DEFAULT: "",
            COMMAND: "kouling",
            IMAGE: "image",
            TEXT: "text",
            CARD: "card",
            WXAPP_CARD: "custom_card",
            COPY_LINK: ""
        }
          , G = ""
          , B = "system"
          , Q = "sdk"
          , V = "manual"
          , q = n("EJiy")
          , F = n.n(q)
          , H = n("Hxbd")
          , j = n("uf4C")
          , K = {
            WEIXIN_TINY_DOMAIN: "weixin",
            SHORT_LINK: "link"
        }
          , J = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.name = "shareDomainModel",
                a.shareURL = n.shareURL || "",
                a.marketActivityID = n.marketActivityID || 0,
                a.platform = n.platform || "",
                a.shortURLApi = n.shortURLApi || "",
                a.shortCommandApi = n.shortCommandApi || "",
                a.domainURLApi = n.domainURLApi || "",
                a.payloadMixin = n.payloadMixin || null,
                a.retryDisabled = !0,
                a.skipDefaultErrorHandling = !0,
                a.shareDomainType = n.shareDomainType || K.WEIXIN_TINY_DOMAIN,
                a
            }
            return y()(t, e),
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this),
                this.path = "api/flow/audience/activity/domain/weixin",
                this.shareDomainType === K.SHORT_LINK ? this.shortURLApi ? this.path = this.shortURLApi : this.shortCommandApi ? this.path = this.shortCommandApi : this.path = "api/flow/audience/activity/domain/short_url" : this.domainURLApi && (this.path = this.domainURLApi)
            }
            ,
            t.prototype.dealParams = function() {
                e.prototype.dealParams.call(this),
                this.params.url = this.shareURL,
                this.params.activity = this.marketActivityID,
                this.params.platform = this.platform,
                this.params.page_sn = j.a.getInstance().getPageSN(),
                this.payloadMixin && "object" === F()(this.payloadMixin) && (this.params = c()(this.params, this.payloadMixin))
            }
            ,
            t.prototype.requestData = function() {
                var t;
                return (t = e.prototype.requestData).call.apply(t, [this].concat(Array.prototype.slice.call(arguments))).then(function(e) {
                    return e
                }, function() {
                    return null
                })
            }
            ,
            t.prototype.process = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return this.shortCommandApi ? {
                    shareText: e.share_text || ""
                } : {
                    domain: e.domain,
                    openAppID: e.open_app_id || "",
                    shortURL: e.short_url || "",
                    shareText: e.share_text || ""
                }
            }
            ,
            t
        }(H.a);
        J.ShareDomainType = K,
        J.ShareDomainPlatform = {
            WECHAT: "h5",
            IOS: "ios",
            ANDROID: "android"
        };
        var Y = J
          , z = n("J66h")
          , Z = [f.QQ_CHAT_SESSION, f.QQ_ZONE, f.QQ_CHAT_SESSION_IMAGE, f.QQ_ZONE_IMAGE]
          , X = function(e) {
            return Z.indexOf(e) >= 0
        }
          , $ = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.name = "dynamicTrace",
                a.shareParams = n.shareParams || {},
                a.platform = n.platform || "",
                a.pageSn = n.pageSn || j.a.getInstance().getPageSN() + "",
                a.pageInfo = n.pageInfo || {
                    page_name: j.a.getInstance().getPageName(),
                    page_url: location && location.href
                },
                a.payloadMixin = n.payloadMixin || null,
                a
            }
            return y()(t, e),
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this),
                this.path = "api/flow/audience/share/trace"
            }
            ,
            t.prototype.dealParams = function() {
                e.prototype.dealParams.call(this),
                this.params.origin = this.platform,
                this.params.share_params = this.shareParams,
                this.params.page_sn = this.pageSn,
                this.params.page_info = this.pageInfo,
                this.payloadMixin && "object" === F()(this.payloadMixin) && (this.params = c()(this.params, this.payloadMixin))
            }
            ,
            t.prototype.process = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).magic_trace
            }
            ,
            t
        }(H.a)
          , ee = {
            CIPHER: "CIPHER_TEXT",
            LINK: "LINK",
            DOMAIN: "DOMAIN",
            NORMAL: "NORMAL",
            IMAGE: "IMAGE",
            COPY: "COPY"
        };
        function te() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
                title: e.title,
                message: e.message,
                thumb_url: e.thumbnailURL,
                share_url: e.shareURL
            }
        }
        function ne() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , t = arguments[1];
            return e.urlWrapType === O.SERVER_SHORT_URL && e.marketActivityID && e.getShareForm(t) === x.COMMAND ? ee.CIPHER : e.urlWrapType === O.SERVER_SHORT_URL && e.marketActivityID && e.getShareForm(t) === x.TEXT ? ee.LINK : L(e.urlWrapType) && e.marketActivityID && e.getShareForm(t) === x.CARD ? ee.DOMAIN : e.getShareForm(t) === x.IMAGE ? ee.IMAGE : ee.NORMAL
        }
        function ae() {
            return g.b.isWeChatMiniProgram() ? g.b.WxApp : g.b.isWeChatPlatform() ? g.b.WeChat : g.b.isQQPlatform() ? g.b.QQ : g.b.isNativePlatform() ? "h5" : ""
        }
        function re(e, t) {
            var n;
            if (!(t && t.key && t.value && t.trace))
                return e;
            var a = new M(e)
              , r = t.key
              , i = t.value
              , o = (t.trace,
            t.trace);
            return h.a.buildURL(c()(((n = {})[r] = i,
            n), a.query), o, a.origin)
        }
        var ie = function() {
            function e() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                u()(this, e),
                this._isInited = !1,
                this._magicTrace = null
            }
            return e.prototype.build = function(e) {
                var t = e.magicTrace
                  , n = void 0 === t ? {} : t;
                return this._isInited ? o.a.resolve() : (n.key && n.value && n.trace && (this._magicTrace = n,
                this._isInited = !0),
                o.a.resolve())
            }
            ,
            e.prototype.isInited = function() {
                return this._isInited
            }
            ,
            e.prototype.transform = function(e) {
                return re(e, this._magicTrace)
            }
            ,
            e.prototype.transformByShareEntity = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return new $({
                    platform: ae(),
                    shareParams: te(e),
                    payloadMixin: e.payloadMixin
                }).post().then(function(t) {
                    return re(e.shareURL, t)
                })
            }
            ,
            e
        }()
          , oe = null;
        ie.getInstance = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return oe || (oe = new ie(e)),
            oe
        }
        ;
        var se = ie
          , ce = Y.ShareDomainType
          , le = Y.ShareDomainPlatform
          , ue = ["mobile.yangkeduo.com", "m.hutaojie.com", "panduoduo.yangkeduo.com"]
          , pe = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.title = t.title || "",
                this.message = t.message || "",
                this.shareURL = t.shareURL || "",
                this.targetShareURL = "",
                this.realShareURL = "",
                this.shareDomain = t.shareDomain || "",
                this.thumbnailURL = t.thumbnailURL || "",
                this.timelineDomain = t.timelineDomain || "",
                this.timelineAppId = t.timelineAppId || "",
                this.marketActivityID = t.marketActivityID || 0,
                this.urlWrapType = t.urlWrapType || O.DEFAULT,
                this.shortURLApi = t.shortURLApi || "",
                this.domainURLApi = t.domainURLApi || "",
                this.payloadMixin = t.payloadMixin || null,
                this.requestUsePost = t.requestUsePost || !1
            }
            return e.prototype.normalize = function() {
                var e = P()(k.a.mark(function e(t) {
                    return k.a.wrap(function(e) {
                        for (; ; )
                            switch (e.prev = e.next) {
                            case 0:
                                return e.abrupt("return", o.a.resolve({}));
                            case 1:
                            case "end":
                                return e.stop()
                            }
                    }, e, this)
                }));
                return function(t) {
                    return e.apply(this, arguments)
                }
            }(),
            e.prototype.setShareURLQueries = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                this.urlWrapType !== O.RAW && (this.shareURL = h.a.buildURL(e, this.shareURL))
            }
            ,
            e.prototype.getShareForm = function(e) {
                return x.DEFAULT
            }
            ,
            e.prototype.getShareMethod = function(e) {
                return G
            }
            ,
            e
        }();
        pe.getWrappedShareURLInfo = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , t = e.shareURL || ""
              , n = e.urlWrapType;
            if (n === O.DEFAULT || n === O.RAW)
                return o.a.resolve({
                    realShareURL: t,
                    targetShareURL: t
                });
            if (e.timelineDomain && e.timelineAppId && n === O.REDIRECT)
                return o.a.resolve(pe.getRedirectURLInfo(t, e.timelineDomain, e.timelineAppId));
            if (e.timelineDomain && n === O.SERVER_DOMAIN)
                return o.a.resolve(pe.getEncodedURLInfo(t, e.timelineDomain));
            if (e.marketActivityID && function(e) {
                return [D.SERVER_CONTROL, D.SERVER_SHORT_URL, D.SERVER_TINY_DOMAIN, D.SERVER_DOMAIN_BASE64, D.DOMAIN_REPLACE].indexOf(e) >= 0
            }(n)) {
                var a = L(n) ? ce.WEIXIN_TINY_DOMAIN : ce.SHORT_LINK;
                return new o.a(function(r, i) {
                    var o = t.replace(/^(\w+\:)?\/\//, "")
                      , s = new Y({
                        shareURL: encodeURIComponent(o),
                        marketActivityID: e.marketActivityID,
                        platform: pe.getShareDomainPlatform(),
                        shareDomainType: a,
                        shortURLApi: e.shortURLApi,
                        shortCommandApi: e.shortCommandApi,
                        domainURLApi: e.domainURLApi,
                        payloadMixin: e.payloadMixin
                    });
                    (e.requestUsePost ? s.post() : s.get()).then(function(i) {
                        if (i) {
                            if (a === ce.WEIXIN_TINY_DOMAIN) {
                                var o = i.domain
                                  , s = void 0 === o ? "" : o
                                  , c = i.openAppID
                                  , l = void 0 === c ? "" : c;
                                return void (n === O.SERVER_DOMAIN_BASE64 ? r(pe.getEncodedURLInfoWithSuffix(t, s, e.marketActivityID)) : n === O.DOMAIN_REPLACE ? r(pe.getDomainReplacedURL(t, s)) : r(pe.getRedirectURLInfo(t, s, n === O.SERVER_TINY_DOMAIN ? "" : l)))
                            }
                            if (a === ce.SHORT_LINK)
                                return void r({
                                    useShortURL: !0,
                                    realShareURL: i.shortURL || t,
                                    targetShareURL: t,
                                    shareText: i.shareText
                                })
                        }
                        r({
                            realShareURL: t,
                            targetShareURL: t
                        })
                    })
                }
                )
            }
            if (n === O.MAGIC_TRACE) {
                var r = se.getInstance().transform(t);
                return o.a.resolve({
                    realShareURL: r,
                    targetShareURL: r
                })
            }
            return n === O.MAGIC_TRACE_DYNAMIC ? se.getInstance().transformByShareEntity(e).then(function(e) {
                return {
                    realShareURL: e,
                    targetShareURL: e
                }
            }, function() {
                return {
                    realShareURL: t,
                    targetShareURL: t
                }
            }) : o.a.resolve({
                realShareURL: t,
                targetShareURL: t
            })
        }
        ,
        pe.getRedirectURLInfo = function(e, t, n) {
            var a = new M(e)
              , r = "http://" + t + (a.pathname + a.search);
            return n ? (r += "&xxx_state=123",
            {
                realShareURL: d.a.format("https://open.weixin.qq.com/connect/oauth2/authorize?response_type=code&scope=snsapi_base&appid={0}&redirect_uri={1}", n, encodeURIComponent(r)),
                targetShareURL: r
            }) : {
                realShareURL: r,
                targetShareURL: r
            }
        }
        ,
        pe.getEncodedURLInfo = function(e, t) {
            var n = d.a.getRandomString(10)
              , a = new M(e)
              , r = a.pathname + a.search
              , i = "http://" + t + "/" + (r = (r = z.Base64.encode(n + "/" + r)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, ","));
            return {
                targetShareURL: i,
                realShareURL: i
            }
        }
        ,
        pe.getEncodedURLInfoWithSuffix = function(e, t, n) {
            var a = new M(e)
              , r = a.pathname + a.search
              , i = "http://" + t + "/" + (r = (r = z.Base64.encode(r)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, ",")) + ".htm?activity=" + n;
            return {
                targetShareURL: i,
                realShareURL: i
            }
        }
        ,
        pe.getDomainReplacedURL = function(e, t) {
            var n = h.a.buildURL({}, e, W(t));
            return {
                targetShareURL: n,
                realShareURL: n
            }
        }
        ,
        pe.getShareDomainPlatform = function() {
            return g.b.Current === g.b.Android ? le.ANDROID : g.b.Current === g.b.IOS ? le.IOS : le.WECHAT
        }
        ,
        pe.getQQShareURL = function(e, t) {
            if (!X(e))
                return t;
            var n = new M(t).hostname;
            return ue.indexOf(n) < 0 && (t = t.replace("//" + n, "//mobile.yangkeduo.com")),
            t
        }
        ;
        var de = pe
          , he = w.ShareErrorCode
          , fe = function(e) {
            function t() {
                var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.ShareEntityClass = de,
                a._hasInited = !1,
                a.shareEntity = n.shareEntity,
                a.shareEntityMap = n.shareEntityMap || {},
                a.disableShareTypes = n.disableShareTypes || [],
                a
            }
            return y()(t, e),
            t.prototype.initShare = function() {
                this._hasInited || (this._hasInited = !0,
                this.setMaxListeners(0),
                this._setupShareTypes(),
                this._setupPlatformShareSDK())
            }
            ,
            t.prototype.isInited = function() {
                return this._hasInited
            }
            ,
            t.prototype.share = function(e) {
                return he.SHARE_ACTION_DISABLE
            }
            ,
            t.prototype.setShareCheck = function(e) {}
            ,
            t.prototype.checkShareTypeEnable = function(e) {
                return 0
            }
            ,
            t.prototype._setupShareTypes = function() {
                return !0
            }
            ,
            t.prototype._setupPlatformShareSDK = function() {
                return o.a.resolve()
            }
            ,
            t.prototype.getShareEntityByShareType = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0
                  , t = arguments[1];
                return e ? this.shareEntityMap[e] || (t ? null : this.shareEntity) : this.shareEntity
            }
            ,
            t.prototype.refreshShare = function(e, t) {
                return e ? (t ? this.shareEntityMap[t] = e : this.shareEntity = e,
                this._setupPlatformShareSDK()) : o.a.resolve()
            }
            ,
            t.prototype.disableShare = function(e) {
                var t = this;
                if (e && "number" == typeof e)
                    this.disableShareTypes.indexOf(e) < 0 && this.disableShareTypes.push(e);
                else {
                    if ("[object Array]" !== Object.prototype.toString.call(e))
                        return;
                    this.disableShareTypes = this.disableShareTypes.concat(e.filter(function(e) {
                        return (t.disableShareTypes || []).indexOf(e) < 0
                    }))
                }
                var n = this._setupShareTypes();
                !n && this._adjustMenu(),
                !n && this._setupPlatformShareSDK()
            }
            ,
            t.prototype._adjustMenu = function() {}
            ,
            t.prototype.createShareEntity = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = arguments[2]
                  , a = this.ShareEntityClass || de;
                if (n)
                    return new a(e);
                var r = {};
                if (t) {
                    var i = this.shareEntityMap[t];
                    r = i ? c()({}, i, e) : c()({}, this.shareEntity, e)
                } else
                    r = c()({}, this.shareEntity, e);
                return new a(r)
            }
            ,
            t.prototype.setupNativeShareButton = function(e) {
                return he.SHARE_NOT_SUPPORTED
            }
            ,
            t
        }(b.EventEmitter)
          , me = g.b.getAppVersion
          , ge = g.b.compareVersion
          , _e = null
          , ve = function e() {
            u()(this, e)
        };
        function Se() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
              , t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""
              , n = me();
            return g.b.Current === g.b.IOS && ge(n, e) >= 0 || g.b.Current === g.b.Android && ge(n, t) >= 0
        }
        ve.NATIVE_SAHRE_ERRORS = {
            USER_REFUSE: 60005,
            USER_CANCEL: 60006
        },
        ve.checkShareTypeSupport = function(e) {
            var t = !1;
            if ("number" != typeof e)
                return !1;
            me();
            switch (e) {
            case f.WECHAT_SESSION:
            case f.WECHAT_TIMELINE:
            case f.WECHAT_SESSION_APP:
                t = !0;
                break;
            case f.WEIBO:
                t = !1;
                break;
            case f.QQ_CHAT_SESSION:
            case f.QQ_ZONE:
                t = ve.checkQQShare();
                break;
            case f.TENCENT_WEIBO:
                t = !1;
                break;
            case f.WECHAT_TIMELINE_IMAGE:
            case f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK:
                t = ve.checkWeChatTimelineShareImage();
                break;
            case f.WECHAT_SESSION_IMAGE:
                t = ve.checkWeChatSessionShareImage();
                break;
            case f.QQ_CHAT_SESSION_IMAGE:
            case f.QQ_ZONE_IMAGE:
                t = ve.checkQQShareImage();
                break;
            case f.WEIBO_IMAGE:
                t = ve.checkWeiboShareImage();
                break;
            case f.WECHAT_SESSION_TEXT_WITH_NO_SDK:
            case f.WECHAT_SESSION_TEXT:
                t = ve.checkWeChatSessionShareText();
                break;
            case f.WECHAT_SESSION_IMAGE_WITH_NO_SDK:
            case f.WECHAT_SESSION_IMAGES_WITH_NO_SDK:
                t = ve.checkWeChatSessionShareImageNoSdk();
                break;
            case f.WECHAT_TIMELINE_TEXT:
                t = ve.checkWeChatTimelineShareText();
                break;
            case f.IOS_SYSTEM_SHARE_CARD:
            case f.WECHAT_SESSION_CARD_WITH_NO_SDK:
            case f.WECHAT_TIMELINE_CARD_WITH_NO_SDK:
                t = ve.checkIOSSystemShare();
                break;
            case f.SHARE_IMAGE_PASSIVELY:
                t = ve.checkSupportSaveImageShare();
                break;
            case f.COPY_LINK:
            case f.FRIENDS:
            case f.WECHAT_BIG_IMAGE:
                t = !0
            }
            return t
        }
        ,
        ve.checkQQShare = function() {
            var e = me();
            return (g.b.Current !== g.b.IOS || 0 !== ge(e, "2.0.8")) && Se("1.1.0", "1.1.0")
        }
        ,
        ve.checkWeiboShare = function() {
            return Se("1.1.0", "1.0.8")
        }
        ,
        ve.checkWeChatTimelineShareImage = function() {
            return Se("1.1.2", "1.1.2")
        }
        ,
        ve.checkWeChatSessionShareImage = function() {
            return Se("3.30.0", "3.30.0")
        }
        ,
        ve.checkWeChatSessionShareText = function() {
            return Se("3.53.0", "3.53.0")
        }
        ,
        ve.checkQQShareImage = function() {
            return Se("3.35.0", "3.35.0")
        }
        ,
        ve.checkWeiboShareImage = function() {
            return Se("3.35.0", "3.35.0")
        }
        ,
        ve.checkWeChatSessionShareImageNoSdk = function() {
            return Se("4.37.0", "4.36.0")
        }
        ,
        ve.checkWeChatTimelineShareText = function() {
            return Se("4.39.0", "4.39.0")
        }
        ,
        ve.checkIOSSystemShare = function() {
            var e = me();
            return g.b.Current === g.b.IOS && ge(e, "4.37.0") >= 0
        }
        ,
        ve.checkSupportSaveImageShare = function() {
            return Se("4.49.0", "4.49.0")
        }
        ,
        ve.hasNewShareAPI = function() {
            var e = me();
            return g.b.Current === g.b.IOS && ge(e, "2.0.0") >= 0
        }
        ,
        ve.isEnableShareCheck = function() {
            return Se("4.51.0", "4.51.0")
        }
        ,
        ve.getShareModuleName = function() {
            return "JSShare"
        }
        ,
        ve.getVenderAppIds = function(e) {
            return Se("4.49.0", "4.49.0") ? Array.isArray(e) ? new o.a(function(t, n) {
                E.a.callNative(ve.getShareModuleName(), "venderAppIds", {
                    channels: e
                }, function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    t(e)
                }, function(e) {
                    n(e)
                })
            }
            ) : o.a.reject({
                message: "invalid params"
            }) : o.a.reject({
                message: "not support"
            })
        }
        ,
        ve.DEFAULT_SHARE_ICON_SIZE = 22,
        ve.DEFAULT_SHARE_ICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABCCAMAAADUivDaAAAAM1BMVEUAAABmZmZmZmZlZWVmZmZmZmZlZWVlZWVoaGhlZWVkZGRmZmZlZWVlZWVlZWVmZmZmZmauFdI/AAAAEHRSTlMAhnjzbtHHEBrfJrGXRzZXUNTSwgAAAPRJREFUWMPt1+sKgzAMBWC71NbLLuf9n3a6sxFYN2vq/gxyEBSFz9pGaLpdOYucuyPJCUtSbheGHo/0Q6swjXhmnNqEqwCYHwfk2iJcFkEuJyDwyi7c+O6V4HhuViFyBkhwVqJNCFwHEq+1CTaB1UCCFWI0BJiXkxJLZkAso2BVK8FaD509SjB/QcQkWBO2iYA1kuLHn5KRbQKvFL8vhT2jUKOs55j3z0WORcUnvVEj9EF6/8JsIzKAd8K6qE444cTviNNBYhrHqZnQOOGEE0444USdyDYhA1Lsfs1dRqrtwTXVPTjTw5y+6EfMwvCtK6pHu6I7B+8m1re+k3UAAAAASUVORK5CYII=",
        ve.getInstance = function() {
            return _e || (_e = new ve),
            _e
        }
        ;
        var ye = ve
          , Ae = 0
          , Ee = 1
          , Ce = 2
          , be = 3
          , Ie = "static"
          , Te = "dynamic"
          , we = 2
          , Ne = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.shareImageWidth = t.shareImageWidth || 375,
                this.shareImageHeight = t.shareImageHeight || 500,
                this.maxSize = t.maxSize || 1e6,
                this.imageRatio = t.imageRatio || we,
                this.items = []
            }
            return e.prototype.w = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                return this.shareImageWidth ? e / this.shareImageWidth : 0
            }
            ,
            e.prototype.h = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                return this.shareImageHeight ? e / this.shareImageHeight : 0
            }
            ,
            e.prototype.paint = function() {}
            ,
            e.prototype.add = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                e.source && this.items.push(e)
            }
            ,
            e.prototype.addElem = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                e.getAttrs && "function" == typeof e.getAttrs && this.items.push(e.getAttrs())
            }
            ,
            e.prototype.process = function() {
                return this.paint(),
                {
                    max_size: this.maxSize,
                    width: this.shareImageWidth * this.imageRatio,
                    height: this.shareImageHeight * this.imageRatio,
                    items: this.items
                }
            }
            ,
            e.prototype.processAsync = function() {
                return o.a.resolve(this.process())
            }
            ,
            e
        }()
          , ke = function(e) {
            return e ? Array.isArray(e) && e.length > 0 ? e[0] : "object" === (void 0 === e ? "undefined" : F()(e)) ? e : null : null
        }
          , Re = function(e) {
            return e ? Array.isArray(e) && e.length > 0 ? e.map(function(e, t) {
                return e ? "string" == typeof e ? {
                    type: Ie,
                    data: e
                } : "object" === (void 0 === e ? "undefined" : F()(e)) ? e.type ? e : {
                    type: Te,
                    options: e
                } : void 0 : null
            }).filter(function(e) {
                return !!e
            }) : "object" === (void 0 === e ? "undefined" : F()(e)) ? [{
                type: Te,
                options: e
            }] : [] : []
        };
        function Pe(e, t) {
            var n = e.drawImageOptions
              , a = e.drawImageClass;
            if (n)
                return t ? o.a.resolve(Re(n)) : o.a.resolve(ke(n));
            if ("function" == typeof a) {
                var r = new a({
                    shareURL: e.shareURL
                });
                return !r instanceof Ne ? o.a.resolve({}) : r.processAsync().catch(function(e) {
                    return o.a.resolve({})
                })
            }
            return o.a.resolve({})
        }
        var De = n("ii9O")
          , Le = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.drawImageOptions = n.drawImageOptions,
                a.redirectURI = n.redirectURI || "",
                a.miniObjectPath = n.miniObjectPath || "",
                a.useWxAppShare = n.useWxAppShare || !1,
                a.forceDowngrade = n.forceDowngrade || !1,
                a.shortCommandApi = n.shortCommandApi || "",
                a.excludeShareChoices = n.excludeShareChoices || [],
                a.thirdPartyOpenType = n.thirdPartyOpenType,
                a.drawImageClass = n.drawImageClass,
                a.needSharedAmount = n.needSharedAmount || !1,
                a
            }
            return y()(t, e),
            t.prototype.normalize = function() {
                var e = P()(k.a.mark(function e(t) {
                    var n, a, r, i, s, l, u, p = this;
                    return k.a.wrap(function(e) {
                        for (; ; )
                            switch (e.prev = e.next) {
                            case 0:
                                n = c()({}, this),
                                a = {
                                    title: n.title,
                                    desc: n.message,
                                    thumbnail: n.thumbnailURL,
                                    share_url: n.shareURL
                                },
                                n.payloadMixin && "object" === (void 0 === (r = n.payloadMixin.extra) ? "undefined" : F()(r)) && void 0 !== r.share_prefer && (a.share_prefer = r.share_prefer),
                                i = !1,
                                e.t0 = t,
                                e.next = e.t0 === f.WECHAT_SESSION ? 7 : e.t0 === f.WECHAT_TIMELINE_IMAGE ? 16 : e.t0 === f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK ? 16 : e.t0 === f.WECHAT_SESSION_IMAGE ? 16 : e.t0 === f.QQ_CHAT_SESSION_IMAGE ? 16 : e.t0 === f.QQ_ZONE_IMAGE ? 16 : e.t0 === f.WEIBO_IMAGE ? 16 : e.t0 === f.WECHAT_SESSION_IMAGE_WITH_NO_SDK ? 16 : e.t0 === f.WECHAT_SESSION_IMAGES_WITH_NO_SDK ? 21 : e.t0 === f.SHARE_IMAGE_PASSIVELY ? 26 : e.t0 === f.IOS_SYSTEM_SHARE_CARD ? 32 : e.t0 === f.WECHAT_SESSION_CARD_WITH_NO_SDK ? 32 : e.t0 === f.WECHAT_TIMELINE_CARD_WITH_NO_SDK ? 32 : 34;
                                break;
                            case 7:
                                if (!n.miniObjectPath) {
                                    e.next = 11;
                                    break
                                }
                                a.mini_object_path = n.miniObjectPath,
                                e.next = 15;
                                break;
                            case 11:
                                if (!n.useWxAppShare || "function" != typeof De.b) {
                                    e.next = 15;
                                    break
                                }
                                return e.next = 14,
                                Object(De.b)(n.shareURL, 1e3);
                            case 14:
                                a.mini_object_path = e.sent;
                            case 15:
                                return e.abrupt("break", 35);
                            case 16:
                                return i = !0,
                                e.next = 19,
                                Pe(n);
                            case 19:
                                return a.options = e.sent,
                                e.abrupt("break", 35);
                            case 21:
                                return i = !0,
                                e.next = 24,
                                Pe(n, !0);
                            case 24:
                                return a.multi_image_options = e.sent,
                                e.abrupt("break", 35);
                            case 26:
                                return i = !0,
                                e.next = 29,
                                Pe(n);
                            case 29:
                                return a.options = e.sent,
                                n.thirdPartyOpenType && (a.open_type = n.thirdPartyOpenType),
                                e.abrupt("break", 35);
                            case 32:
                                return a.excluded_types = n.excludeShareChoices,
                                e.abrupt("break", 35);
                            case 34:
                                return e.abrupt("break", 35);
                            case 35:
                                if (s = [f.WECHAT_SESSION_TEXT_WITH_NO_SDK, f.WECHAT_SESSION_TEXT, f.WECHAT_TIMELINE_TEXT].indexOf(t) >= 0,
                                this.targetShareURL = n.shareURL,
                                this.realShareURL = n.shareURL,
                                this.useShortURL = !1,
                                X(t) && (l = de.getQQShareURL(t, this.shareURL),
                                a.share_url = l,
                                a.shareURL = l,
                                this.realShareURL = l,
                                this.targetShareURL = l),
                                t === f.WECHAT_SESSION && a.mini_object_path && (this.realShareURL = this.targetShareURL = a.mini_object_path),
                                t !== f.WECHAT_TIMELINE && (t !== f.WECHAT_SESSION || a.mini_object_path)) {
                                    e.next = 45;
                                    break
                                }
                                return e.abrupt("return", de.getWrappedShareURLInfo(n).then(function(e) {
                                    var t = e.realShareURL
                                      , n = e.targetShareURL
                                      , r = e.useShortURL;
                                    return p.useShortURL = r,
                                    p.realShareURL = t,
                                    p.targetShareURL = n,
                                    a.share_url = t,
                                    a
                                }));
                            case 45:
                                if (!i || n.urlWrapType !== O.SERVER_SHORT_URL) {
                                    e.next = 49;
                                    break
                                }
                                return e.abrupt("return", de.getWrappedShareURLInfo(n).then(function(e) {
                                    var t = e.realShareURL
                                      , r = e.targetShareURL
                                      , i = e.useShortURL
                                      , o = e.shareText;
                                    return p.targetShareURL = r,
                                    n.shortCommandApi ? (p.pcode = o,
                                    a.share_url = o) : (p.useShortURL = i,
                                    p.realShareURL = t,
                                    a.share_url = i ? W(t) : t),
                                    a
                                }));
                            case 49:
                                if (!s) {
                                    e.next = 60;
                                    break
                                }
                                if (u = a.title || "",
                                n.urlWrapType !== O.SERVER_SHORT_URL) {
                                    e.next = 55;
                                    break
                                }
                                return e.abrupt("return", de.getWrappedShareURLInfo(n).then(function(e) {
                                    var t = e.realShareURL
                                      , r = e.targetShareURL
                                      , i = e.useShortURL
                                      , o = e.shareText;
                                    if (p.targetShareURL = r,
                                    n.shortCommandApi) {
                                        var s = i ? o : ""
                                          , c = s || r;
                                        u = d.a.format(u, c, r, s),
                                        a.title = a.desc = u,
                                        p.pcode = u
                                    } else {
                                        var l = i ? t : ""
                                          , h = l || r;
                                        u = d.a.format(u, h, r, l),
                                        a.title = a.desc = u,
                                        p.useShortURL = i,
                                        p.realShareURL = h
                                    }
                                    return a
                                }));
                            case 55:
                                return u = d.a.format(u, n.shareURL),
                                a.title = a.desc = u,
                                e.abrupt("return", o.a.resolve(a));
                            case 58:
                                e.next = 61;
                                break;
                            case 60:
                                return e.abrupt("return", o.a.resolve(a));
                            case 61:
                            case "end":
                                return e.stop()
                            }
                    }, e, this)
                }));
                return function(t) {
                    return e.apply(this, arguments)
                }
            }(),
            t.prototype.getShareForm = function(e) {
                switch (e) {
                case f.WECHAT_SESSION:
                    return this.miniObjectPath || this.useWxAppShare ? x.WXAPP_CARD : x.CARD;
                case f.QQ_CHAT_SESSION:
                case f.WECHAT_TIMELINE:
                case f.QQ_ZONE:
                case f.TENCENT_WEIBO:
                case f.WECHAT_SESSION_CARD_WITH_NO_SDK:
                case f.WECHAT_TIMELINE_CARD_WITH_NO_SDK:
                    return x.CARD;
                case f.WECHAT_TIMELINE_IMAGE:
                case f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK:
                case f.WECHAT_SESSION_IMAGE:
                case f.QQ_CHAT_SESSION_IMAGE:
                case f.QQ_ZONE_IMAGE:
                case f.WEIBO_IMAGE:
                case f.WECHAT_TIMELINE_IMAGES:
                case f.WECHAT_SESSION_IMAGE_WITH_NO_SDK:
                case f.WECHAT_SESSION_IMAGES_WITH_NO_SDK:
                case f.SHARE_IMAGE_PASSIVELY:
                    return x.IMAGE;
                case f.WEIBO:
                    return x.TEXT;
                case f.WECHAT_SESSION_TEXT_WITH_NO_SDK:
                case f.WECHAT_SESSION_TEXT:
                case f.WECHAT_TIMELINE_TEXT:
                    return this.shortCommandApi ? x.COMMAND : x.TEXT;
                case f.COPY_LINK:
                    return x.COPY_LINK;
                case f.WECHAT_SESSION_APP:
                }
                return x.DEFAULT
            }
            ,
            t.prototype.getShareMethod = function(e) {
                switch (e) {
                case f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK:
                case f.WECHAT_SESSION_TEXT_WITH_NO_SDK:
                case f.WECHAT_SESSION_IMAGE_WITH_NO_SDK:
                case f.WECHAT_SESSION_IMAGES_WITH_NO_SDK:
                case f.WECHAT_SESSION_CARD_WITH_NO_SDK:
                case f.WECHAT_TIMELINE_CARD_WITH_NO_SDK:
                    return B;
                case f.WECHAT_SESSION:
                case f.QQ_CHAT_SESSION:
                case f.WECHAT_TIMELINE:
                case f.QQ_ZONE:
                case f.TENCENT_WEIBO:
                case f.WECHAT_TIMELINE_IMAGE:
                case f.WECHAT_SESSION_IMAGE:
                case f.QQ_CHAT_SESSION_IMAGE:
                case f.QQ_ZONE_IMAGE:
                case f.WEIBO_IMAGE:
                case f.WECHAT_TIMELINE_IMAGES:
                case f.WEIBO:
                case f.WECHAT_SESSION_TEXT:
                case f.WECHAT_TIMELINE_TEXT:
                    return Q;
                case f.SHARE_IMAGE_PASSIVELY:
                    return this.thirdPartyOpenType ? V : G;
                case f.WECHAT_SESSION_APP:
                }
                return G
            }
            ,
            t
        }(de);
        Le.processDrawImageOptions = ke,
        Le.processDrawImageOptionsMuti = Re;
        var Oe = Le
          , Me = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.name = "loadShareLimit",
                a.pageSn = n.pageSn || "",
                a.pageInfo = n.pageInfo || {},
                a
            }
            return y()(t, e),
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this),
                this.path = "api/flow/audience/share/types"
            }
            ,
            t.prototype.dealParams = function() {
                e.prototype.dealParams.call(this),
                this.params.page_sn = this.pageSn,
                this.params.page_info = this.pageInfo,
                this.params.platform = "h5"
            }
            ,
            t
        }(H.a)
          , Ue = w.ShareErrorCode
          , We = (ye.checkShareTypeSupport,
        ye.getShareModuleName)
          , xe = function() {
            function e() {
                u()(this, e),
                this._inited = !1,
                this._queryShareTypePromise = null,
                this._rules = null,
                this._enableShareTypes = []
            }
            return e.prototype.build = function() {
                var e = this;
                return this._inited ? o.a.resolve() : (this._queryShareTypePromise || (this._queryShareTypePromise = this.loadRules(),
                this._queryShareTypePromise.then(function(t) {
                    return e._inited = !0,
                    e._processRules(t),
                    se.getInstance().build({
                        magicTrace: t.magic_trace
                    })
                }).catch(function(t) {
                    e._inited = !0
                })),
                this._queryShareTypePromise)
            }
            ,
            e.prototype.getRules = function() {
                var e = this;
                return this.build().then(function() {
                    return e._rules
                }, function() {
                    return o.a.resolve(e._rules)
                })
            }
            ,
            e.prototype.loadRules = function() {
                var e = j.a.getInstance();
                return g.b.isNativePlatform() ? new o.a(function(t, n) {
                    pinbridge.callNative(We(), "queryShareTypes", {
                        page_sn: e.getPageSN() + "",
                        page_info: {
                            page_name: e.getPageName(),
                            page_url: location && location.href
                        }
                    }, function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        t(e)
                    }, function(e) {
                        n(e)
                    })
                }
                ) : new Me({
                    pageSn: e.getPageSN() + "",
                    pageInfo: {
                        page_name: e.getPageName(),
                        page_url: location && location.href
                    }
                }).post()
            }
            ,
            e.prototype._processRules = function() {
                var e = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).share_types || []
                  , t = [];
                return this._rules = e.reduce(function(e, n) {
                    var a = n.share_type;
                    return a && (e[a] = n,
                    t.push(parseInt(a, 10))),
                    e
                }, {}),
                this._enableShareTypes = t,
                this._rules
            }
            ,
            e.prototype.getRuleByType = function(e) {
                return (this._rules || {})[e]
            }
            ,
            e.prototype.checkSync = function(e, t) {
                if (!this._rules)
                    return Ue.SHARE_LIMITER_NOT_INIT;
                if (this._enableShareTypes.indexOf(e) < 0)
                    return Ue.SHARE_TYPE_DISABLED;
                var n = t.getShareForm(e)
                  , a = (this.getRuleByType(e) || {}).share_methods || [];
                return [x.COMMAND, x.TEXT].indexOf(n) >= 0 ? t.urlWrapType === O.SERVER_SHORT_URL && t.marketActivityID && (t.shortURLApi && a.indexOf(ee.LINK) >= 0 || t.shortCommandApi && a.indexOf(ee.CIPHER) >= 0) ? 0 : a.indexOf(ee.NORMAL) >= 0 ? 0 : Ue.SHARE_TYPE_DISABLED : [f.WECHAT_SESSION, f.WECHAT_TIMELINE].indexOf(e) >= 0 ? L(t.urlWrapType) && t.marketActivityID && a.indexOf(ee.DOMAIN) < 0 ? Ue.SHARE_TYPE_DISABLED : a.indexOf(ee.NORMAL) >= 0 ? 0 : Ue.SHARE_TYPE_DISABLED : 0
            }
            ,
            e
        }();
        var Ge, Be = w.ShareErrorCode, Qe = ye.checkShareTypeSupport, Ve = ye.getShareModuleName, qe = ye.NATIVE_SAHRE_ERRORS, Fe = r()(f).map(function(e) {
            return f[e]
        }).filter(function(e) {
            return [f.WECHAT_BIG_IMAGE].indexOf(e) <= 0
        }), He = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.ShareEntityClass = Oe,
                a._enableShareTypes = Fe.concat(),
                a.nativeShareEnv = ye.getInstance(),
                a.shareLimiter = new xe,
                a._isEnableShareCheck = !1,
                a.setShareCheck(!0),
                a
            }
            return y()(t, e),
            t.prototype.setShareCheck = function(e) {
                g.b.isTinyNativePlatform && g.b.isTinyNativePlatform() ? this._isEnableShareCheck = !0 : this._isEnableShareCheck = !!e && ye.isEnableShareCheck()
            }
            ,
            t.prototype.checkShareTypeEnable = function(e) {
                var t = this.getShareEntityByShareType(e);
                if (!this.validateShareParams(e, t))
                    return Be.SHARE_PARAMS_NOT_VALID;
                if (!Qe(e) || this._enableShareTypes.indexOf(e) < 0)
                    return Be.SHARE_TYPE_DISABLED;
                if (this._isEnableShareCheck && [f.COPY_LINK].indexOf(e) < 0) {
                    var n = this.shareLimiter.checkSync(e, t);
                    if (n)
                        return n
                }
                return 0
            }
            ,
            t.prototype.share = function(e) {
                this.getShareEntityByShareType(e);
                var t = this.checkShareTypeEnable(e);
                return t || (e === f.WECHAT_BIG_IMAGE ? this._nativeShareBigImage(e) : [f.WECHAT_SESSION, f.WECHAT_TIMELINE, f.WEIBO, f.QQ_CHAT_SESSION, f.QQ_ZONE, f.TENCENT_WEIBO, f.WECHAT_SESSION_APP, f.FRIENDS].indexOf(e) >= 0 ? this._nativeShareCard(e) : [f.WECHAT_SESSION_CARD_WITH_NO_SDK, f.WECHAT_TIMELINE_CARD_WITH_NO_SDK].indexOf(e) >= 0 ? this._nativeShareCardSpecial(e) : [f.WECHAT_TIMELINE_IMAGE, f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK, f.WECHAT_SESSION_IMAGE, f.QQ_CHAT_SESSION_IMAGE, f.QQ_ZONE_IMAGE, f.WEIBO_IMAGE, f.WECHAT_SESSION_IMAGE_WITH_NO_SDK, f.SHARE_IMAGE_PASSIVELY].indexOf(e) >= 0 ? this._nativeShareImage(e) : [f.WECHAT_SESSION_TEXT_WITH_NO_SDK, f.WECHAT_SESSION_TEXT, f.WECHAT_TIMELINE_TEXT].indexOf(e) >= 0 ? this._nativeShareText(e) : f.COPY_LINK === e ? this._nativeShareClipboard(e) : Be.SHARE_TYPE_NOT_FOUND)
            }
            ,
            t.prototype.validateShareParams = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return !(e === f.WEIBO && !t.redirectURI)
            }
            ,
            t.prototype._setupShareTypes = function() {}
            ,
            t.prototype.refreshShare = function(t, n) {
                var a = e.prototype.refreshShare.call(this, t, n);
                return this.emit(m.ON_SHARE_PREPARE, {
                    shareType: n
                }),
                a
            }
            ,
            t.prototype._setupPlatformShareSDK = function() {
                var e = this;
                return this._isEnableShareCheck ? (this._queryShareTypePromise || (this._queryShareTypePromise = this.shareLimiter.build().catch(function(t) {
                    return e.emit(m.SHARE_LIMIT_LOAD_FAIL),
                    o.a.resolve()
                })),
                this._queryShareTypePromise) : o.a.resolve()
            }
            ,
            t.prototype._nativeShareCard = function(e) {
                var t = this;
                this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                });
                var n = this.getShareEntityByShareType(e);
                return n.normalize(e).then(function(a) {
                    var r = c()({
                        type: e,
                        redirect_uri: n.redirectURI || "",
                        share_params: a,
                        share_method: ne(n, e)
                    });
                    n.needSharedAmount && (r.show_check_detail = 1),
                    t._invokeNativeShare(r, function(n) {
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ee,
                            responseData: n
                        })
                    }, function(n, a) {
                        var r = (a = parseInt(a, 10) || 0) === qe.USER_CANCEL ? be : Ce;
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: r,
                            nativeShareErrorCode: a,
                            responseData: n
                        })
                    })
                }),
                0
            }
            ,
            t.prototype._nativeShareCardSpecial = function(e) {
                var t = this;
                this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                });
                var n = this.getShareEntityByShareType(e);
                return n.normalize(e).then(function(a) {
                    var r = c()({
                        type: f.IOS_SYSTEM_SHARE_CARD,
                        share_params: a,
                        share_method: ne(n, e)
                    });
                    t._invokeNativeShare(r, function(n) {
                        var a = n.share_type
                          , r = n.success
                          , i = "com.tencent.xin.sharetimeline" === a && r;
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: i ? Ee : Ce,
                            responseData: n
                        })
                    }, function(n, a) {
                        var r = (a = parseInt(a, 10) || 0) === qe.USER_CANCEL ? be : Ce;
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: r,
                            nativeShareErrorCode: a,
                            responseData: n
                        })
                    })
                }),
                0
            }
            ,
            t.prototype._nativeShareImage = function(e) {
                var t = this;
                this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                });
                var n = this.getShareEntityByShareType(e)
                  , a = e;
                return n.normalize(e).then(function(r) {
                    var i = {
                        type: a,
                        share_params: r,
                        share_method: ne(n, e)
                    }
                      , o = !1;
                    a === f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK && (i.complete = function() {
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            useComplete: !0,
                            shareResultType: Ee
                        })
                    }
                    ,
                    o = !0),
                    E.a.check(Ve(), "share", function() {
                        t._invokeNativeShare(i, function(n) {
                            !o && t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: Ee,
                                responseData: n
                            })
                        }, function(n, a) {
                            var r = (a = parseInt(a, 10)) === qe.USER_CANCEL ? be : Ce;
                            !o && t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: r,
                                nativeShareErrorCode: a,
                                responseData: n
                            })
                        })
                    }, function() {
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ce
                        })
                    })
                }),
                0
            }
            ,
            t.prototype._nativeShareText = function(e) {
                var t = this;
                this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                });
                var n = this.getShareEntityByShareType(e)
                  , a = e;
                return n.normalize(e).then(function(r) {
                    var i = c()({
                        type: a,
                        share_params: r,
                        share_method: ne(n, e)
                    })
                      , o = !1;
                    if (n.forceDowngrade || g.b.Current === g.b.IOS && a === f.WECHAT_SESSION_TEXT_WITH_NO_SDK)
                        return t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ce,
                            shareParams: r
                        }),
                        0;
                    g.b.Current === g.b.Android && a === f.WECHAT_SESSION_TEXT_WITH_NO_SDK && (i.complete = function() {
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            useComplete: !0,
                            shareResultType: Ee
                        })
                    }
                    ,
                    o = !0),
                    t._invokeNativeShare(i, function(n) {
                        !o && t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ee,
                            responseData: n
                        })
                    }, function(n, a) {
                        var r = (a = parseInt(a, 10) || 0) === qe.USER_CANCEL ? be : Ce;
                        !o && t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: r,
                            nativeShareErrorCode: a,
                            responseData: n
                        })
                    })
                }),
                0
            }
            ,
            t.prototype._nativeShareBigImage = function(e) {
                return Be.SHARE_TYPE_DISABLED
            }
            ,
            t.prototype._nativeShareClipboard = function(e) {
                var t = this;
                this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                });
                var n = this.getShareEntityByShareType(e);
                return n.normalize(e).then(function() {
                    var a = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).share_url || n.shareURL;
                    (g.b.isNativePlatform() ? new o.a(function(e, t) {
                        E.a.callNative("JSStorage", "getPasteboard", null, function() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            e(t.text)
                        }, function(e) {
                            t(e)
                        })
                    }
                    ) : o.a.reject()).then(null, function() {
                        return o.a.resolve("")
                    }).then(function(n) {
                        (function(e) {
                            return "string" != typeof e ? o.a.reject() : g.b.isNativePlatform() ? new o.a(function(t, n) {
                                E.a.callNative("JSStorage", "setPasteboard", {
                                    text: e
                                }, t, n)
                            }
                            ) : o.a.reject()
                        }
                        )(a).then(function() {
                            t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: Ee,
                                content: a,
                                originContent: n
                            })
                        }, function() {
                            t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: Ce,
                                content: a,
                                originContent: n
                            })
                        })
                    })
                }),
                0
            }
            ,
            t.prototype.setupNativeShareButton = function() {
                var e = this
                  , t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , n = t.shareIcon
                  , a = void 0 === n ? ye.DEFAULT_SHARE_ICON : n
                  , r = t.shareIconSize
                  , i = void 0 === r ? ye.DEFAULT_SHARE_ICON_SIZE : r;
                return "string" != typeof a || "number" != typeof i ? Be.SHARE_PARAMS_NOT_VALID : g.b.isNativeTabBarVersion ? (E.a.callNative("JSUIControl", "setRightBarButtons", {
                    buttons: [{
                        icons: {
                            normal: a
                        },
                        callback: function() {
                            e.emit(m.ON_SHARE_BUTTON_CLICKED)
                        },
                        size: i
                    }]
                }),
                0) : ye.hasNewShareAPI() ? (E.a.callNative("JSUIControl", "setRightBarButtons", {
                    buttons: [{
                        icons: {
                            normal: a
                        },
                        size: i
                    }]
                }, function() {
                    C.a.register("onRightBarButtonPress", function() {
                        e.emit(m.ON_SHARE_BUTTON_CLICKED)
                    })
                }),
                0) : Be.SHARE_NOT_SUPPORTED
            }
            ,
            t.prototype._invokeNativeShare = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = arguments[2]
                  , a = Ve()
                  , r = "share"
                  , i = j.a.getInstance()
                  , o = i.getPageSN() + "";
                this._isEnableShareCheck ? (e = c()({
                    origin: "h5",
                    page_sn: o,
                    page_info: {
                        page_name: i.getPageName(),
                        page_url: location && location.href
                    }
                }, e),
                r = "performShare") : e.page_sn = o,
                E.a.callNative(a, r, e, t, n)
            }
            ,
            t
        }(fe), je = function(e) {
            function t() {
                return u()(this, t),
                v()(this, e.apply(this, arguments))
            }
            return y()(t, e),
            t.prototype.normalize = function(e) {
                var t = this;
                return new o.a(function(n, a) {
                    var r = c()({}, t)
                      , i = r.shareURL;
                    t.targetShareURL = t.shareURL,
                    t.realShareURL = t.shareURL,
                    t.useShortURL = !1,
                    e === f.WECHAT_TIMELINE || e === f.WECHAT_SESSION ? de.getWrappedShareURLInfo(r).then(function(e) {
                        var a = e.realShareURL
                          , i = e.targetShareURL
                          , o = e.useShortURL;
                        t.useShortURL = o,
                        t.targetShareURL = i,
                        t.realShareURL = a,
                        n({
                            title: r.title,
                            desc: r.message,
                            imgUrl: r.thumbnailURL,
                            link: a
                        })
                    }, function() {}) : X(e) ? (t.targetShareURL = de.getQQShareURL(e, i),
                    t.realShareURL = t.targetShareURL,
                    n({
                        title: r.title,
                        desc: r.message,
                        imgUrl: r.thumbnailURL,
                        link: t.realShareURL
                    })) : n({
                        title: r.title,
                        desc: r.message,
                        imgUrl: r.thumbnailURL,
                        link: i
                    })
                }
                )
            }
            ,
            t.prototype.getShareForm = function(e) {
                return x.CARD
            }
            ,
            t.prototype.getShareMethod = function(e) {
                return Q
            }
            ,
            t
        }(de), Ke = w.ShareErrorCode, Je = ((Ge = {})[f.WECHAT_SESSION] = {
            name: "onMenuShareAppMessage",
            tag: "menuItem:share:appMessage"
        },
        Ge[f.WECHAT_TIMELINE] = {
            name: "onMenuShareTimeline",
            tag: "menuItem:share:timeline"
        },
        Ge[f.QQ_CHAT_SESSION] = {
            name: "onMenuShareQQ",
            tag: "menuItem:share:qq"
        },
        Ge[f.QQ_ZONE] = {
            name: "onMenuShareQZone",
            tag: "menuItem:share:QZone"
        },
        Ge[f.TENCENT_WEIBO] = {
            name: "onMenuShareWeibo",
            tag: "menuItem:share:weiboApp"
        },
        Ge), Ye = [f.WECHAT_SESSION, f.WECHAT_TIMELINE, f.QQ_CHAT_SESSION, f.QQ_ZONE, f.TENCENT_WEIBO], ze = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.ShareEntityClass = je,
                a._enableShareTypes = Ye.concat(),
                a
            }
            return y()(t, e),
            t.prototype.share = function() {
                return Ke.SHARE_ACTION_DISABLE
            }
            ,
            t.prototype.refreshShare = function(e, t) {
                var n = this;
                return e ? t ? (this.shareEntityMap[t] = e,
                "undefined" == typeof wx ? (this.emit(m.SDK_INIT_FAILED),
                o.a.resolve()) : this.refreshWeChatChannelShare(t)) : (this.shareEntity = e,
                this._enableShareTypes.forEach(function(t) {
                    n.shareEntityMap[t] = n.createShareEntity(e, t)
                }),
                this._setupPlatformShareSDK()) : o.a.resolve()
            }
            ,
            t.prototype._setupShareTypes = function() {
                var e = this
                  , t = this._enableShareTypes.length;
                return this._enableShareTypes = Ye.filter(function(t) {
                    return e.disableShareTypes.indexOf(t) < 0
                }),
                t === this._enableShareTypes.length
            }
            ,
            t.prototype._setupPlatformShareSDK = function() {
                var e = this;
                return "undefined" == typeof wx ? (this.emit(m.SDK_INIT_FAILED),
                o.a.resolve()) : o.a.all(this._enableShareTypes.map(function(t) {
                    e.refreshWeChatChannelShare(t)
                }))
            }
            ,
            t.prototype._adjustMenu = function() {
                var e = this
                  , t = Ye.filter(function(t) {
                    return e._enableShareTypes.indexOf(t) < 0
                }).map(function(e) {
                    return Je[e].tag
                });
                window.wx && wx.hideMenuItems({
                    menuList: t
                })
            }
            ,
            t.prototype.refreshWeChatChannelShare = function(e) {
                var t = Je[e];
                return t ? this._setupWeChatChannelShare(e, t.name) : null
            }
            ,
            t.prototype._setupWeChatChannelShare = function(e) {
                var t = this
                  , n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                if (!window.wx || "function" != typeof window.wx[n])
                    return o.a.resolve();
                var a = this.shareEntityMap[e] || this.shareEntity;
                return a ? (this.emit(m.ON_SHARE_PREPARE, {
                    shareType: e
                }),
                a.normalize(e).then(function(a) {
                    var r = c()({
                        trigger: function() {
                            t.emit(m.ON_SHARE_TRIGGER, {
                                shareType: e
                            })
                        },
                        success: function() {
                            t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: Ee
                            }),
                            t.refreshWeChatChannelShare(e)
                        },
                        fail: function() {
                            t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: Ce
                            }),
                            t.refreshWeChatChannelShare(e)
                        },
                        cancel: function() {
                            t.emit(m.ON_SHARE_COMPLETED, {
                                shareType: e,
                                shareResultType: be
                            }),
                            t.refreshWeChatChannelShare(e)
                        }
                    }, a);
                    window.wx[n](r)
                }, function() {
                    return o.a.resolve()
                })) : o.a.resolve()
            }
            ,
            t
        }(fe);
        ze.SUPPORTED_SHARE_TYPE = Ye.concat();
        var Ze, Xe, $e = ze, et = function(e) {
            function t() {
                return u()(this, t),
                v()(this, e.apply(this, arguments))
            }
            return y()(t, e),
            t.prototype.normalize = function(e) {
                var t = this;
                return new o.a(function(n, a) {
                    var r = c()({}, t);
                    X(e) ? (t.targetShareURL = de.getQQShareURL(e, r.shareURL),
                    t.realShareURL = t.targetShareURL,
                    n({
                        title: r.title,
                        desc: r.message,
                        share_url: t.realShareURL,
                        image_url: r.thumbnailURL,
                        back: !0
                    })) : n({
                        title: r.title,
                        desc: r.message,
                        share_url: r.shareURL,
                        image_url: r.thumbnailURL,
                        back: !0
                    })
                }
                )
            }
            ,
            t.prototype.getShareForm = function(e) {
                return x.CARD
            }
            ,
            t.prototype.getShareMethod = function(e) {
                return Q
            }
            ,
            t
        }(de), tt = w.ShareErrorCode, nt = [f.QQ_CHAT_SESSION, f.QQ_ZONE, f.WECHAT_SESSION, f.WECHAT_TIMELINE], at = ((Ze = {})[f.QQ_CHAT_SESSION] = 0,
        Ze[f.QQ_ZONE] = 1,
        Ze[f.WECHAT_SESSION] = 2,
        Ze[f.WECHAT_TIMELINE] = 3,
        Ze), rt = ((Xe = {})[f.QQ_CHAT_SESSION] = "menuItem:share:qq",
        Xe[f.QQ_ZONE] = "menuItem:share:QZone",
        Xe[f.WECHAT_SESSION] = "menuItem:share:appMessage",
        Xe[f.WECHAT_TIMELINE] = "menuItem:share:timeline",
        Xe), it = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.ShareEntityClass = et,
                a._enableShareTypes = nt.concat(),
                a
            }
            return y()(t, e),
            t.prototype.share = function(e) {
                var t = this;
                if (this._enableShareTypes.indexOf(e) < 0)
                    return tt.SHARE_TYPE_DISABLED;
                if ("undefined" == typeof mqq || void 0 === mqq.ui)
                    return tt.SHARE_NOT_SUPPORTED;
                var n = this.getShareEntityByShareType(e);
                return this.emit(m.ON_SHARE_TRIGGER, {
                    shareType: e
                }),
                n.normalize(e).then(function() {
                    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    n.share_type = at[e],
                    window.mqq.ui.shareMessage(n, t.createShareCallback(e))
                }),
                0
            }
            ,
            t.prototype._adjustMenu = function() {
                var e = this
                  , t = nt.filter(function(t) {
                    return e._enableShareTypes.indexOf(t) < 0
                }).map(function(e) {
                    return rt[e]
                });
                window.mqq && mqq.hideMenuItems({
                    menuList: t
                })
            }
            ,
            t.prototype.createShareCallback = function(e) {
                var t = this;
                return function() {
                    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    switch (parseInt(n.retCode, 10)) {
                    case 0:
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ee
                        });
                        break;
                    case 1:
                    case -2:
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: be
                        });
                        break;
                    default:
                        t.emit(m.ON_SHARE_COMPLETED, {
                            shareType: e,
                            shareResultType: Ce
                        })
                    }
                }
            }
            ,
            t.prototype._setupShareTypes = function() {
                var e = this
                  , t = this._enableShareTypes.length;
                return this._enableShareTypes = nt.filter(function(t) {
                    return (e.disableShareTypes || []).indexOf(t) < 0
                }),
                t === this._enableShareTypes.length
            }
            ,
            t.prototype._setupPlatformShareSDK = function() {
                var e = this;
                return "undefined" == typeof mqq || void 0 === mqq.ui ? (this.emit(m.SDK_INIT_FAILED),
                o.a.resolve()) : (window.mqq.ui.setOnShareHandler(function(t) {
                    var n = nt[parseInt(t, 10)]
                      , a = e.getShareEntityByShareType(n);
                    a && (e.emit(m.ON_SHARE_TRIGGER, {
                        shareType: n
                    }),
                    a.normalize(n).then(function() {
                        var a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        a.share_type = t,
                        window.mqq.ui.shareMessage(a, e.createShareCallback(n))
                    }))
                }),
                o.a.resolve())
            }
            ,
            t
        }(fe);
        it.SUPPORTED_SHARE_TYPE = nt;
        var ot = it
          , st = function(e) {
            function t() {
                return u()(this, t),
                v()(this, e.apply(this, arguments))
            }
            return y()(t, e),
            t.prototype.normalize = function() {
                var e = P()(k.a.mark(function e(t) {
                    var n;
                    return k.a.wrap(function(e) {
                        for (; ; )
                            switch (e.prev = e.next) {
                            case 0:
                                return n = c()({}, this),
                                e.abrupt("return", o.a.resolve({
                                    title: n.title,
                                    thumbnail: n.thumbnailURL,
                                    share_url: n.shareURL
                                }));
                            case 2:
                            case "end":
                                return e.stop()
                            }
                    }, e, this)
                }));
                return function(t) {
                    return e.apply(this, arguments)
                }
            }(),
            t.prototype.getShareForm = function(e) {
                return x.CARD
            }
            ,
            t.prototype.getShareMethod = function(e) {
                return G
            }
            ,
            t
        }(de)
          , ct = w.ShareErrorCode
          , lt = [f.WECHAT_SESSION]
          , ut = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.ShareEntityClass = st,
                a._enableShareTypes = lt.concat(),
                a
            }
            return y()(t, e),
            t.prototype.share = function(e) {
                return ct.SHARE_ACTION_DISABLE
            }
            ,
            t.prototype.refreshWxAppChannelShare = function(e) {
                return this._setupPlatformShareSDK()
            }
            ,
            t.prototype.notifyWxAppShareComplete = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ee;
                this.emit(m.ON_SHARE_COMPLETED, {
                    shareType: e,
                    shareResultType: t
                }),
                this.refreshWxAppChannelShare(e)
            }
            ,
            t.prototype._setupPlatformShareSDK = function() {
                var e = this;
                return "object" !== ("undefined" == typeof wx ? "undefined" : F()(wx)) || "object" !== F()(wx.miniProgram) || "function" != typeof wx.miniProgram.postMessage ? (this.emit(m.SDK_INIT_FAILED),
                o.a.resolve()) : (this._enableShareTypes.forEach(function(t) {
                    var n = e.getShareEntityByShareType(t);
                    n && (e.emit(m.ON_SHARE_PREPARE, {
                        shareType: t
                    }),
                    n.normalize(t).then(function(e) {
                        try {
                            wx.miniProgram.postMessage({
                                data: {
                                    message_type: "share",
                                    share_info: e
                                }
                            })
                        } catch (e) {}
                    }))
                }),
                o.a.resolve())
            }
            ,
            t
        }(fe)
          , pt = n("Fcpp")
          , dt = "success"
          , ht = "fail"
          , ft = "cancel"
          , mt = "complete"
          , gt = "error"
          , _t = "event"
          , vt = {
            SHARE: "share",
            SHARE_RESULT: "share_result"
        }
          , St = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.userID = t.userID || "",
                this.shareID = t.shareID || "",
                this.op = t.op || _t,
                this.subOP = t.subOP || "",
                this.shareChannel = t.shareChannel || "",
                this.shareResult = t.shareResult || "",
                this.shareURL = t.shareURL || "",
                this.shareDomain = t.shareDomain || "",
                this.shareForm = t.shareForm || "",
                this.shareMethod = t.shareMethod || "",
                this.shareAppID = t.shareAppID,
                this.pcode = t.pcode,
                this.wxShareCount = t.wxShareCount
            }
            return e.prototype.normalize = function(e) {
                return this.subOP === vt.SHARE ? {
                    op: this.op,
                    sub_op: this.subOP,
                    share_id: this.shareID,
                    share_channel: this.shareChannel,
                    share_url: this.shareURL,
                    share_domain: this.shareDomain,
                    share_form: this.shareForm,
                    share_method: this.shareMethod,
                    share_app_id: this.shareAppID,
                    pcode: this.pcode
                } : this.subOP === vt.SHARE_RESULT ? {
                    op: this.op,
                    sub_op: this.subOP,
                    event: "share_result",
                    share_id: this.shareID,
                    share_channel: this.shareChannel,
                    share_url: this.shareURL,
                    share_domain: this.shareDomain,
                    share_result: this.shareResult,
                    share_form: this.shareForm,
                    share_method: this.shareMethod,
                    share_app_id: this.shareAppID,
                    wx_share_count: this.wxShareCount,
                    pcode: this.pcode
                } : {}
            }
            ,
            e.prototype.getShareURLTrackingQueries = function() {
                return e.getTrackingQueries(this)
            }
            ,
            e
        }();
        St.TRACKING_SUB_OP = vt,
        St.getTrackingQueries = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return {
                refer_share_id: e.shareID,
                refer_share_uid: e.userID,
                refer_share_channel: e.shareChannel
            }
        }
        ;
        var yt = St;
        function At(e) {
            e = e || 32;
            for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n = t.length, a = "", r = 0; r < e; r++)
                a += t.charAt(Math.floor(Math.random() * n));
            return a
        }
        var Et, Ct = {
            UNKNOWN: "unknown",
            APP_MESSAGE: "message",
            TIMELINE: "timeline",
            QQ: "qq",
            QQ_ZONE: "qzone",
            QQ_WEIBO: "qq_weibo",
            SINA_WEIBO: "weibo",
            CLIPBOARD: "copy_link"
        }, bt = ((Et = {})[f.WECHAT_SESSION] = Ct.APP_MESSAGE,
        Et[f.WECHAT_TIMELINE] = Ct.TIMELINE,
        Et[f.WEIBO] = Ct.SINA_WEIBO,
        Et[f.QQ_CHAT_SESSION] = Ct.QQ,
        Et[f.QQ_ZONE] = Ct.QQ_ZONE,
        Et[f.TENCENT_WEIBO] = Ct.QQ_WEIBO,
        Et[f.WECHAT_SESSION_APP] = Ct.APP_MESSAGE,
        Et[f.WECHAT_TIMELINE_IMAGE] = Ct.TIMELINE,
        Et[f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK] = Ct.TIMELINE,
        Et[f.WECHAT_SESSION_IMAGE] = Ct.APP_MESSAGE,
        Et[f.QQ_CHAT_SESSION_IMAGE] = Ct.QQ,
        Et[f.QQ_ZONE_IMAGE] = Ct.QQ_ZONE,
        Et[f.WEIBO_IMAGE] = Ct.SINA_WEIBO,
        Et[f.FRIENDS] = Ct.UNKNOWN,
        Et[f.WECHAT_BIG_IMAGE] = Ct.APP_MESSAGE,
        Et[f.WECHAT_SESSION_TEXT_WITH_NO_SDK] = Ct.APP_MESSAGE,
        Et[f.WECHAT_SESSION_TEXT] = Ct.APP_MESSAGE,
        Et[f.WECHAT_SESSION_IMAGE_WITH_NO_SDK] = Ct.APP_MESSAGE,
        Et[f.WECHAT_SESSION_IMAGES_WITH_NO_SDK] = Ct.APP_MESSAGE,
        Et[f.WECHAT_TIMELINE_TEXT] = Ct.TIMELINE,
        Et[f.WECHAT_SESSION_CARD_WITH_NO_SDK] = Ct.APP_MESSAGE,
        Et[f.WECHAT_TIMELINE_CARD_WITH_NO_SDK] = Ct.TIMELINE,
        Et[f.COPY_LINK] = Ct.CLIPBOARD,
        Et);
        function It() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            return bt[e] || Ct.UNKNOWN
        }
        var Tt, wt = n("3OdE"), Nt = wt.a.constant;
        function kt() {
            return d.a.getSelfUID() || parseInt(d.a.getCookieByName(Nt.CookieKey.UID), 10) || 0
        }
        var Rt = {
            DEFAULT: 0,
            WECHAT: 1,
            QQ: 2,
            WEIBO: 3
        }
          , Pt = ((Tt = {})[Ct.UNKNOWN] = Rt.DEFAULT,
        Tt[Ct.APP_MESSAGE] = Rt.WECHAT,
        Tt[Ct.TIMELINE] = Rt.WECHAT,
        Tt[Ct.QQ] = Rt.QQ,
        Tt[Ct.QQ_ZONE] = Rt.QQ,
        Tt[Ct.QQ_WEIBO] = Rt.QQ,
        Tt[Ct.SINA_WEIBO] = Rt.WEIBO,
        Tt);
        var Dt = function(e) {
            return Pt[e] || Rt.DEFAULT
        }
          , Lt = function() {
            function e() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                u()(this, e),
                this._venderAppIDs = {},
                this._isInited = !1
            }
            return e.prototype.build = function(e) {
                var t = e.wechatAppID;
                return this._isInited ? o.a.resolve() : (this._isInited = !0,
                g.b.isNativePlatform() ? this._buildNativeCache() : g.b.isWeChatPlatform() ? this._buildWeChatCache(t) : o.a.resolve())
            }
            ,
            e.prototype.isInited = function() {
                return this._isInited
            }
            ,
            e.prototype._buildNativeCache = function() {
                var e = this;
                return ye.getVenderAppIds([Rt.WECHAT]).then(function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    e._venderAppIDs = c()(e._venderAppIDs, t)
                }).catch(function() {
                    return o.a.resolve()
                })
            }
            ,
            e.prototype._buildWeChatCache = function(e) {
                return this._venderAppIDs[Rt.WECHAT] = e,
                o.a.resolve()
            }
            ,
            e.prototype.getAppIDSync = function(e) {
                var t = Dt(e);
                return this._venderAppIDs[t]
            }
            ,
            e
        }()
          , Ot = null;
        Lt.getInstance = function(e) {
            return Ot || (Ot = new Lt(e)),
            Ot
        }
        ;
        var Mt = Lt
          , Ut = w.ShareErrorCode
          , Wt = yt.TRACKING_SUB_OP;
        var xt = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.transparentTransmission = t.transparentTransmission || {},
                this.trackingEntity = null,
                this.onTriggerListener = null,
                this.onCompletedListener = null,
                this.shareController = null,
                this._cachePrepareInfo = {}
            }
            return e.prototype.listen = function(e) {
                e && e instanceof fe && (this.shareController = e,
                this._setupDefaultTrackListener(e))
            }
            ,
            e.prototype.disconnect = function() {
                this.shareController && this._removeDefaultTrackListener(this.shareController)
            }
            ,
            e.prototype.updateTrackerTrans = function(e) {
                this.transparentTransmission = d.a.extend(this.transparentTransmission, e)
            }
            ,
            e.prototype._setupDefaultTrackListener = function(e) {
                this._removeDefaultTrackListener(e),
                this.onPrepareListener = this._onDefaultSharePrepare.bind(this),
                this.onTriggerListener = this._onDefaultShareTrigger.bind(this),
                this.onCompletedListener = this._onDefaultShareCompleted.bind(this),
                e.on(m.ON_SHARE_PREPARE, this.onPrepareListener),
                e.on(m.ON_SHARE_TRIGGER, this.onTriggerListener),
                e.on(m.ON_SHARE_COMPLETED, this.onCompletedListener)
            }
            ,
            e.prototype._removeDefaultTrackListener = function(e) {
                this.onPrepareListener && e.removeListener(m.ON_SHARE_PREPARE, this.onPrepareListener),
                this.onTriggerListener && e.removeListener(m.ON_SHARE_TRIGGER, this.onTriggerListener),
                this.onCompletedListener && e.removeListener(m.ON_SHARE_COMPLETED, this.onCompletedListener)
            }
            ,
            e.prototype._sendLog = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = c()(e, this.transparentTransmission);
                pt.a.trackingRecord(t)
            }
            ,
            e.prototype._onDefaultSharePrepare = function(e) {
                var t = e.shareType;
                if (this._cachePrepareInfo[t]) {
                    var n = this.shareController.getShareEntityByShareType(t) || {}
                      , a = this._cachePrepareInfo[t];
                    n.setShareURLQueries(yt.getTrackingQueries(a))
                } else {
                    var r = this.shareController.getShareEntityByShareType(t)
                      , i = {
                        userID: kt(),
                        shareID: At(),
                        shareChannel: It(t)
                    };
                    r && r.setShareURLQueries(yt.getTrackingQueries(i)),
                    this._cachePrepareInfo[t] = i
                }
            }
            ,
            e.prototype._onDefaultShareTrigger = function(e) {
                var t = e.shareType
                  , n = this.shareController.getShareEntityByShareType(t) || {}
                  , a = this._cachePrepareInfo[t];
                this._cachePrepareInfo[t] = null;
                var r = It(t)
                  , i = Mt.getInstance();
                if (this.trackingEntity = new yt(c()({
                    userID: kt(),
                    shareID: At(),
                    subOP: Wt.SHARE,
                    shareChannel: r,
                    timelineDomain: n.timelineDomain,
                    shareForm: n.getShareForm && n.getShareForm(t),
                    shareMethod: n.getShareMethod && n.getShareMethod(t),
                    shareAppID: i.getAppIDSync(r)
                }, a)),
                !a && n.setShareURLQueries(yt.getTrackingQueries(this.trackingEntity)),
                n.getShareForm(t) !== x.COMMAND) {
                    var o = n.targetShareURL || n.shareURL;
                    this.trackingEntity.shareURL = o,
                    this.trackingEntity.shareDomain = new M(o).origin
                }
                this._sendLog(this.trackingEntity.normalize(t))
            }
            ,
            e.prototype._onDefaultShareCompleted = function(e) {
                var t = e.shareType
                  , n = e.shareResultType
                  , a = e.useComplete
                  , r = e.responseData
                  , i = void 0 === r ? {} : r;
                if (!this.trackingEntity)
                    return Ut.SHARE_STATUS_ILLEGAL;
                var o = this.shareController.getShareEntityByShareType(t) || {}
                  , s = this.getShareResultByType(n);
                if (a && (s = mt),
                o.getShareForm(t) !== x.COMMAND) {
                    var c = o.realShareURL || o.shareURL;
                    this.trackingEntity.shareURL = c,
                    this.trackingEntity.shareDomain = new M(c).origin
                } else
                    this.trackingEntity.pcode = o.pcode;
                var l = function(e) {
                    return e && "object" === (void 0 === e ? "undefined" : F()(e)) ? "string" != typeof e.wx_app_id ? null : e.wx_app_id : null
                }(i);
                l && (this.trackingEntity.shareAppID = l),
                i.hasOwnProperty("wx_share_count") && (this.trackingEntity.wxShareCount = i.wx_share_count,
                delete i.wx_share_count),
                this.trackingEntity.subOP = Wt.SHARE_RESULT,
                this.trackingEntity.shareResult = s,
                o.forceDowngrade || g.b.Current === g.b.IOS && t === f.WECHAT_SESSION_TEXT_WITH_NO_SDK || (this._sendLog(this.trackingEntity.normalize(t)),
                this.trackingEntity = null)
            }
            ,
            e.prototype.trackProlongation = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                  , n = arguments[2];
                if (!this.trackingEntity)
                    return !1;
                this.trackingEntity.shareMethod = V,
                this.trackingEntity.shareResult = mt;
                var a = c()(this.trackingEntity.normalize(e), t);
                return this.trackingEntity = null,
                "function" == typeof n ? n(a) : this._sendLog(a),
                !0
            }
            ,
            e.prototype.getShareResultByType = function() {
                switch (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) {
                case Ae:
                    return mt;
                case Ee:
                    return dt;
                case Ce:
                    return ht;
                case be:
                    return ft;
                default:
                    return gt
                }
            }
            ,
            e
        }()
          , Gt = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.name = "shareContentCheck",
                a.shareParams = n.shareParams || {},
                a.platform = n.platform || "",
                a.pageSn = n.pageSn || j.a.getInstance().getPageSN() + "",
                a.pageInfo = n.pageInfo || {
                    page_name: j.a.getInstance().getPageName(),
                    page_url: location && location.href
                },
                a
            }
            return y()(t, e),
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this),
                this.path = "api/flow/audience/share/content"
            }
            ,
            t.prototype.dealParams = function() {
                e.prototype.dealParams.call(this),
                this.params.origin = this.platform,
                this.params.share_params = this.shareParams,
                this.params.page_sn = this.pageSn,
                this.params.page_info = this.pageInfo
            }
            ,
            t.prototype.process = function() {
                return arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
            }
            ,
            t
        }(H.a)
          , Bt = function(e) {
            function t(n) {
                u()(this, t);
                var a = v()(this, e.call(this, n));
                return a.name = "performShareLog",
                a.shareParams = n.shareParams || {},
                a.shareType = n.shareType || 0,
                a.shareMethod = n.shareMethod || "",
                a.platform = n.platform || "",
                a.pageSn = n.pageSn || j.a.getInstance().getPageSN(),
                a.pageInfo = n.pageInfo || {
                    page_name: j.a.getInstance().getPageName(),
                    page_url: location && location.href
                },
                a.extra = n.extra || {},
                a
            }
            return y()(t, e),
            t.prototype.dealPath = function() {
                e.prototype.dealPath.call(this),
                this.path = "api/flow/audience/share/perform"
            }
            ,
            t.prototype.dealParams = function() {
                e.prototype.dealParams.call(this),
                this.params.origin = this.platform,
                this.params.share_type = this.shareType,
                this.params.share_params = this.shareParams,
                this.params.share_method = this.shareMethod,
                this.params.page_sn = this.pageSn,
                this.params.page_info = this.pageInfo,
                this.params.extra = this.extra
            }
            ,
            t.prototype.process = function() {
                return arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
            }
            ,
            t
        }(H.a)
          , Qt = {
            REACH_HOUR_LIMIT: 43367,
            REACH_DAY_LIMIT: 43368
        }
          , Vt = function() {
            function e() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                u()(this, e),
                this._shareController = null,
                this._onPerformShareErrorHandler = null
            }
            return e.prototype.listen = function(e) {
                e && e instanceof fe && (this._shareController = e,
                this._setupListener(e))
            }
            ,
            e.prototype.disconnect = function() {
                this.removeListener()
            }
            ,
            e.prototype._setupListener = function(e) {
                this.removeListener(),
                this._onPerformShareErrorHandler = this._onPerformShareError.bind(this),
                e.on(m.PERFORM_LOG_FAILED, this._onPerformShareErrorHandler)
            }
            ,
            e.prototype.removeListener = function() {
                this._shareController && this._onPerformShareErrorHandler && this._shareController.removeListener(m.PERFORM_LOG_FAILED, this._onPerformShareErrorHandler)
            }
            ,
            e.prototype._onPerformShareError = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = e.error || {}
                  , n = e.shareType
                  , a = parseInt(t.errorCode, 10) || 0;
                [Qt.REACH_DAY_LIMIT, Qt.REACH_HOUR_LIMIT].indexOf(a) >= 0 && (this._shareController.emit(m.SHARE_REACH_LIMIT, {
                    shareType: n,
                    errorCode: a
                }),
                this.hideShareMenuOption(n))
            }
            ,
            e.prototype.hideShareMenuOption = function(e) {
                var t = this._shareController;
                e && t && t.disableShare(e)
            }
            ,
            e
        }()
          , qt = "undefined" != typeof window
          , Ft = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.shareController = null,
                this.shareTracker = null,
                this.menuWatcher = null,
                this.platform = ae(),
                this._disableContentCheck = !1,
                this._disablePerformShareLog = !1,
                this.controllerOptions = t.controllerOptions || {},
                this.noDefaultShare = t.noDefaultShare || !1,
                this.disableShare = t.disableShare || !1
            }
            return e.prototype.setup = function() {
                qt && (this._setupController(),
                this._setupShareTracker(),
                this._setupMenuWatcher(),
                this._setupPerformShareLog())
            }
            ,
            e.prototype._setupController = function() {
                var e = this;
                if (!this.shareController) {
                    var t = this.controllerOptions;
                    g.b.isWeChatMiniProgram() ? this.shareController = new ut(t) : g.b.isWeChatPlatform() ? (this.shareController = new $e(t),
                    this.noDefaultShare || this._prepareShareController()) : g.b.isQQPlatform() ? (this.shareController = new ot(t),
                    this.noDefaultShare || this._prepareShareController()) : (g.b.isNativePlatform() || g.b.isTinyNativePlatform && g.b.isTinyNativePlatform()) && (this.shareController = new He(t),
                    this.shareController.on(m.ON_SHARE_COMPLETED, function(t) {
                        var n = t.shareType
                          , a = t.shareResultType
                          , r = t.nativeShareErrorCode;
                        a === Ce && [Qt.REACH_HOUR_LIMIT, Qt.REACH_DAY_LIMIT].indexOf(r) >= 0 && e.shareController.emit(m.SHARE_REACH_LIMIT, {
                            shareType: n,
                            errorCode: r
                        })
                    }))
                }
            }
            ,
            e.prototype._prepareShareController = function() {
                this.shareController && !this.shareController.isInited() && this.shareController.initShare()
            }
            ,
            e.prototype._setupMenuWatcher = function() {
                this.menuWatcher || (this.menuWatcher = new Vt,
                this.menuWatcher.listen(this.shareController))
            }
            ,
            e.prototype._setupShareTracker = function() {
                this.disableTracker || this.shareTracker || (this.shareTracker = new xt({
                    transparentTransmission: this.trackerTrans
                }),
                this.shareTracker.listen(this.shareController))
            }
            ,
            e.prototype._setupPerformShareLog = function() {
                var e = this;
                this.shareController && !g.b.isNativePlatform() && this.shareController.on(m.ON_SHARE_COMPLETED, function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    if (!e._disablePerformShareLog && t.shareResultType === Ee) {
                        var n = t.shareType
                          , a = e.getShareEntity(n);
                        new Bt({
                            platform: e.platform,
                            shareType: n,
                            shareParams: te(a),
                            shareMethod: ne(a, n),
                            extra: a.payloadMixin && a.payloadMixin.extra
                        }).post().catch(function(t) {
                            e.shareController.emit(m.PERFORM_LOG_FAILED, {
                                shareType: n,
                                error: t
                            })
                        })
                    }
                })
            }
            ,
            e.prototype.share = function(e) {
                var t = this;
                return !this.shareController || this.disableShare ? o.a.reject() : (this._prepareShareController(),
                new o.a(function(n, a) {
                    var r = t
                      , i = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                          , t = e.shareResultType;
                        o(),
                        Ee === t ? n(e) : a(e)
                    };
                    function o() {
                        r.shareController.removeListener(m.ON_SHARE_COMPLETED, i)
                    }
                    t.shareController.on(m.ON_SHARE_COMPLETED, i);
                    var s = t.shareController.share(e);
                    s && (o(),
                    t.shareController.emit(m.ON_SHARE_INTERRUPT, {
                        shareType: e,
                        shareErrorType: s
                    }),
                    a({
                        shareType: e,
                        shareErrorType: s
                    }))
                }
                ))
            }
            ,
            e.prototype.checkShareContent = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return this._disableContentCheck || g.b.isNativePlatform() ? o.a.resolve() : new Gt({
                    platform: this.platform,
                    shareParams: te(e)
                }).post()
            }
            ,
            e.prototype.setContentCheck = function(e) {
                this._disableContentCheck = !e
            }
            ,
            e.prototype.setPerformShareLog = function(e) {
                this._disablePerformShareLog = !e
            }
            ,
            e.prototype.prepareShare = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = this
                  , n = arguments[1]
                  , a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                if (!this.shareController)
                    return o.a.resolve();
                this._prepareShareController();
                var r = e.entityConfig
                  , i = void 0 === r ? {} : r
                  , s = e.statisticsConfig
                  , c = void 0 === s ? {} : s;
                this.shareTracker && this.shareTracker.updateTrackerTrans(c);
                var l = this.shareController.createShareEntity(i, n);
                return a.skipShareContentCheck ? this.shareController.refreshShare(l, n) : this.checkShareContent(l).then(function() {
                    return t.shareController.refreshShare(l, n)
                })
            }
            ,
            e.prototype.getShareController = function() {
                return this.shareController
            }
            ,
            e.prototype.getShareTracker = function() {
                return this.shareTracker
            }
            ,
            e.prototype.getShareEntity = function(e, t) {
                return this.shareController ? this.shareController.getShareEntityByShareType(e, t) : null
            }
            ,
            e.prototype.setupNativeShareButton = function(e, t) {
                this.shareController && (this.shareController.removeAllListeners(m.ON_SHARE_BUTTON_CLICKED),
                "function" == typeof t && this.shareController.on(m.ON_SHARE_BUTTON_CLICKED, t),
                this.shareController.setupNativeShareButton(e))
            }
            ,
            e
        }()
          , Ht = {
            USELESS: -1,
            DEFAULT: 0,
            OUT_OF_DATE: 1,
            FORBIDDEN: 2,
            ABANDONED: 3
        }
          , jt = {
            title: Ht.DEFAULT,
            message: Ht.DEFAULT,
            thumbnailURL: Ht.DEFAULT,
            shareURL: Ht.DEFAULT,
            shareDomain: Ht.DEFAULT,
            waterMark: Ht.DEFAULT,
            timelineDomain: Ht.DEFAULT,
            timelineAppId: Ht.DEFAULT,
            urlWrapType: Ht.DEFAULT,
            drawImageOptions: Ht.DEFAULT,
            drawImageClass: Ht.DEFAULT,
            marketActivityID: Ht.DEFAULT,
            addRandomPrefix: Ht.DEFAULT,
            miniObjectPath: Ht.DEFAULT,
            useWxAppShare: Ht.DEFAULT,
            shortURLApi: Ht.DEFAULT,
            shortCommandApi: Ht.DEFAULT,
            domainURLApi: Ht.DEFAULT,
            forceDowngrade: Ht.DEFAULT,
            payloadMixin: Ht.DEFAULT,
            requestUsePost: Ht.DEFAULT,
            excludeShareChoices: Ht.DEFAULT,
            thirdPartyOpenType: Ht.DEFAULT,
            needSharedAmount: Ht.DEFAULT
        }
          , Kt = {}
          , Jt = {
            onlyWeChat: Ht.USELESS,
            noDefaultShare: Ht.DEFAULT,
            isSDKPrepare: Ht.DEFAULT,
            disableShare: Ht.DEFAULT,
            disableCopyUrl: Ht.USELESS,
            enableBroswerOpen: Ht.USELESS
        }
          , Yt = {
            cid: Ht.DEFAULT,
            campaign: Ht.DEFAULT
        }
          , zt = {
            wechatAppID: Ht.DEFAULT,
            magicTrace: Ht.DEFAULT
        }
          , Zt = Ht
          , Xt = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this.cacheRaw = t.cacheRaw || !1,
                this.deleteAfterCollect = t.deleteAfterCollect || !1
            }
            return e.prototype.filter = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = this._filterShareEntity(e)
                  , n = this._filterShareCallbacks(e)
                  , a = this._filterStatistics(e)
                  , r = this._filterShareConfigFlag(e)
                  , i = this._filterShareOther(e);
                return {
                    _rawShareInfo: this.cacheRaw ? e : null,
                    entityConfig: t,
                    callbackConfig: n,
                    statisticsConfig: a,
                    flowControllConfig: r,
                    otherConfig: i,
                    compatibleShareConfig: {}
                }
            }
            ,
            e.prototype._filterByItems = function() {
                var e = this
                  , t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                  , a = {};
                return (r()(n) || []).forEach(function(r, i) {
                    var o = n[r];
                    o === Zt.FORBIDDEN ? delete t[r] : o === Zt.ABANDONED ? delete t[r] : void 0 !== t[r] && (a[r] = t[r],
                    e.deleteAfterCollect && delete t[r])
                }),
                a
            }
            ,
            e.prototype._filterShareEntity = function(e) {
                return this._filterByItems(e, jt)
            }
            ,
            e.prototype._filterShareConfigFlag = function(e) {
                return this._filterByItems(e, Jt)
            }
            ,
            e.prototype._filterShareCallbacks = function(e) {
                return this._filterByItems(e, Kt)
            }
            ,
            e.prototype._filterStatistics = function(e) {
                return this._filterByItems(e, Yt)
            }
            ,
            e.prototype._filterShareOther = function(e) {
                return this._filterByItems(e, zt)
            }
            ,
            e
        }()
          , $t = "!share_v2"
          , en = "!share_v3"
          , tn = (wt.a.constants,
        {});
        "undefined" != typeof window && (tn = wt.a.get(location.host) || {});
        var nn = {
            code: null,
            from: null,
            isappinstalled: null,
            at: null,
            share_id: null,
            is_back: null,
            page_id: null,
            list_id: null
        }
          , an = ["refer_page_name", "refer_page_section", "refer_page_element", "refer_page_id", "refer_page_sn", "refer_page_el_sn", "refer_mid", "refer_adg", "refer_cam", "refer_ced"]
          , rn = null
          , on = function() {
            function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                u()(this, e),
                this._hasInited = !1,
                this.opts = t || {},
                this.shopConfig = t.shopConfig,
                this.defaultShareEntityConfig = {},
                this.shareManager = null,
                this.shareInfoFilter = null,
                this._sdkPrepared = !1
            }
            return e.prototype.setup = function() {
                this._hasInited || (this._hasInited = !0,
                this._setupShareInfoFilter(),
                this._setupShareManager(),
                this._prepareDefaultShare(),
                this.waitAppIDCacheBuild())
            }
            ,
            e.prototype._setupShareInfoFilter = function() {
                this.shareInfoFilter || (this.shareInfoFilter = new Xt(this.opts.shareInfoFilterConfig))
            }
            ,
            e.prototype._setupShareManager = function() {
                if (!this.shareManager) {
                    var e = c()({}, {
                        noDefaultShare: !1,
                        disableShare: !1,
                        useNativeShareButton: !1
                    }, this.opts.shareManagerConfig);
                    this.shareManager = new Ft(e),
                    this.shareManager.setup()
                }
            }
            ,
            e.prototype._prepareDefaultShare = function() {
                var e = this.shopConfig || tn.shop || {}
                  , t = e.name || "拼多多";
                c()(this.defaultShareEntityConfig, {
                    title: t + "商城",
                    message: "风靡全国的拼单商城，优质商品新鲜直供，快一起来" + t + "吧",
                    thumbnailURL: e.logo,
                    shareURL: "/"
                }),
                this.prepareShare(this.defaultShareEntityConfig, void 0, {
                    skipShareContentCheck: !0
                })
            }
            ,
            e.prototype._prepareShareByShareType = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = arguments[2];
                if (!this._hasInited)
                    return o.a.reject();
                var a = e.entityConfig
                  , r = void 0 === a ? {} : a;
                e.flowControllConfig;
                return this._buildThumbnailURL(r, t),
                this._buildShareURL(r, t),
                this.shareManager.prepareShare(e, t, n)
            }
            ,
            e.prototype.prepareShare = function(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                if (!this._hasInited)
                    return o.a.reject();
                var a = this.shareInfoFilter.filter(e)
                  , r = this._prepareShareByShareType(a, t, n);
                return this._checkSDKPrepared(a),
                r
            }
            ,
            e.prototype.prepareShareSafe = function() {
                var e = this
                  , t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , n = arguments[1];
                if (!this._hasInited)
                    return o.a.reject();
                var a = this.shareInfoFilter.filter(t)
                  , r = a.flowControllConfig
                  , i = void 0 === r ? {} : r;
                if (!this._sdkPrepared && !i.isSDKPrepare)
                    return this.waitSDKReady().then(function() {
                        return e._prepareShareByShareType(a, n)
                    });
                var s = this._prepareShareByShareType(a, n);
                return this._checkSDKPrepared(a),
                s
            }
            ,
            e.prototype.waitSDKReady = function() {
                var e = this;
                return this.waitWeChatSDKReady().then(function() {
                    return e.waitAppIDCacheBuild()
                })
            }
            ,
            e.prototype.waitWeChatSDKReady = function() {
                if (this._sdkPrepared)
                    return o.a.resolve();
                if (this.sdkReadyPromise)
                    return this.sdkReadyPromise;
                var e = this.shareManager.getShareController();
                return e ? (this.sdkReadyPromise = new o.a(function(t, n) {
                    e.once(m.ON_SDK_READY, function() {
                        t()
                    })
                }
                ),
                this.sdkReadyPromise) : o.a.resolve()
            }
            ,
            e.prototype.waitAppIDCacheBuild = function() {
                var e = Mt.getInstance();
                if (e.isInited())
                    return o.a.resolve();
                if (this._actualWeChatAppID)
                    return e.build({
                        wechatAppID: this._actualWeChatAppID
                    });
                if (!this.appIDReadyPromise) {
                    var t = this.shareManager.getShareController();
                    if (!t)
                        return o.a.resolve();
                    this.appIDReadyPromise = new o.a(function(n, a) {
                        t.once(m.ON_SDK_READY, function(t) {
                            var a = t.wechatAppID
                              , r = t.magicTrace;
                            o.a.all([e.build({
                                wechatAppID: a
                            }), se.getInstance().build({
                                magicTrace: r
                            })]).then(function() {
                                n()
                            })
                        })
                    }
                    )
                }
                return this.appIDReadyPromise
            }
            ,
            e.prototype.share = function(e, t) {
                var n = this;
                return this._hasInited ? t ? this.prepareShareSafe(t, e).then(function() {
                    return n.shareManager.share(e)
                }) : this.shareManager.share(e) : o.a.reject()
            }
            ,
            e.prototype._buildThumbnailURL = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = e.thumbnailURL;
                if (void 0 !== n) {
                    var a = e.waterMark
                      , r = n || "";
                    void 0 !== a && null !== a || (a = $t),
                    r = p.a.addWaterMark(r, a),
                    t === f.WECHAT_SESSION && a === $t && (r = p.a.addWaterMark(r, en, !0)),
                    r = (r || "").replace(/^\/\//, "http://"),
                    e.thumbnailURL = r
                }
            }
            ,
            e.prototype._buildShareURL = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                  , t = arguments[1]
                  , n = (arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                e.shareURL);
                if (n) {
                    if (e.urlWrapType !== O.RAW) {
                        var a = new M(n)
                          , i = a.query || {}
                          , o = r()(i).reduce(function(e) {
                            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            return an.indexOf(t) >= 0 && (e[t] = null),
                            e
                        }, {})
                          , s = j.a.getInstance().getExtendTransferParameters(!0)
                          , c = {
                            _wv: 41729,
                            _wvx: 10
                        };
                        !g.b.isWeChatPlatform() || t !== f.QQ_CHAT_SESSION && t !== f.QQ_ZONE || (c.sf_tag = "wechat"),
                        t !== f.WECHAT_TIMELINE_IMAGE && t !== f.WECHAT_TIMELINE_IMAGE_WITH_NO_SDK || (c.from = "qrImg");
                        var l = a.pathname || "";
                        e.addRandomPrefix && (l = l.replace(/(\w+)\.html/g, function(e) {
                            return Math.floor(1e3 * Math.random()) + "" + e
                        }));
                        var u = d.a.extend(c, i, s, nn, o)
                          , p = e.shareDomain || tn.shareDomain;
                        e.shareURL = h.a.buildURL(u, h.a.fullURL(l), p)
                    }
                } else
                    delete e.shareURL
            }
            ,
            e.prototype._checkSDKPrepared = function(e) {
                var t = e.flowControllConfig
                  , n = void 0 === t ? {} : t
                  , a = e.otherConfig
                  , r = void 0 === a ? {} : a;
                if (n.isSDKPrepare && !this._sdkPrepared) {
                    this._sdkPrepared = !0,
                    r.wechatAppID && (this._actualWeChatAppID = r.wechatAppID);
                    var i = this.shareManager.getShareController();
                    i && i.emit(m.ON_SDK_READY, {
                        wechatAppID: r.wechatAppID,
                        magicTrace: r.magicTrace
                    })
                }
            }
            ,
            e.prototype.getShareManager = function() {
                return this.shareManager ? this.shareManager : null
            }
            ,
            e.prototype.setupNativeShareButton = function(e, t) {
                if (this.shareManager)
                    return this.shareManager.setupNativeShareButton(e, t)
            }
            ,
            e
        }();
        on.getInstance = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return rn || (rn = new on(e)),
            rn
        }
        ;
        var sn = on
          , cn = {
            ALIGNMENT_CENTER: "alignment_center",
            BOLD_FONT: "bold_font",
            CORRECTION_LEVEL: "correction_level",
            DATA: "data",
            FILL: "fill",
            FONT_SIZE: "font_size",
            FONT_COLOR: "font_color",
            HEIGHT: "height",
            POS_X: "x",
            POS_Y: "y",
            SOURCE: "source",
            WIDTH: "width",
            KEY: "key"
        };
        var ln = r()(cn).reduce(function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , t = arguments[1];
            return e[cn[t]] = 1,
            e
        }, {})
          , un = function() {
            function e() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                var t = arguments[1]
                  , n = arguments[2]
                  , a = arguments[3]
                  , r = arguments[4]
                  , i = arguments[5];
                u()(this, e),
                this.attributes = {},
                this.setBounds(t, n, a, r),
                this.setData(i)
            }
            return e.prototype.setAttr = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
                  , t = arguments[1];
                ln[e] && (this.attributes[e] = t)
            }
            ,
            e.prototype.setLocation = function(e, t) {
                void 0 !== e && void 0 !== t && (this.setAttr(cn.POS_X, e),
                this.setAttr(cn.POS_Y, t))
            }
            ,
            e.prototype.setSize = function(e, t) {
                void 0 !== e && void 0 !== t && (this.setAttr(cn.WIDTH, e),
                this.setAttr(cn.HEIGHT, t))
            }
            ,
            e.prototype.setData = function(e) {
                void 0 !== e && this.setAttr(cn.DATA, e)
            }
            ,
            e.prototype.setBounds = function(e, t, n, a) {
                this.setLocation(e, t),
                this.setSize(n, a)
            }
            ,
            e.prototype.setKey = function(e) {
                this.setAttr(cn.KEY, e)
            }
            ,
            e.prototype.getAttrs = function() {
                return this.attributes
            }
            ,
            e
        }();
        un.SOURCE_TYPE = {
            RECTANGLE: "rectangle",
            IMAGE: "image",
            TEXT: "text",
            QRCODE: "qrcode"
        },
        un.ATTRIBUTES = cn,
        un.ATTRIBUTES_VALUES = ln,
        un.color = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return parseInt(e.slice(1), 16)
        }
        ,
        un.CorrectionLevel = {
            M: 0,
            L: 1,
            Q: 3,
            H: 2
        };
        var pn = un
          , dn = pn.ATTRIBUTES
          , hn = pn.SOURCE_TYPE
          , fn = (function(e) {
            function t() {
                u()(this, t);
                var n = v()(this, e.apply(this, arguments));
                return n.setAttr(dn.SOURCE, hn.IMAGE),
                n
            }
            y()(t, e)
        }(pn),
        pn.ATTRIBUTES)
          , mn = pn.SOURCE_TYPE
          , gn = pn.CorrectionLevel
          , _n = r()(gn).map(function(e) {
            return gn[e]
        })
          , vn = function(e) {
            function t() {
                u()(this, t);
                var n = v()(this, e.apply(this, arguments));
                return n.setAttr(fn.SOURCE, mn.QRCODE),
                n
            }
            return y()(t, e),
            t.prototype.setCorrectionLevel = function(e) {
                _n.indexOf(e) < 0 || this.setAttr(fn.CORRECTION_LEVEL, e)
            }
            ,
            t
        }(pn);
        vn.CorrectionLevel = gn;
        var Sn = pn.ATTRIBUTES
          , yn = pn.SOURCE_TYPE
          , An = (function(e) {
            function t() {
                u()(this, t);
                var n = v()(this, e.apply(this, arguments));
                return n.setAttr(Sn.SOURCE, yn.TEXT),
                n
            }
            y()(t, e),
            t.prototype.setFontSize = function(e) {
                e && this.setAttr(Sn.FONT_SIZE, e)
            }
            ,
            t.prototype.setRemFontSize = function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                this.setFontSize(45 * e)
            }
            ,
            t.prototype.setColor = function(e) {
                var t = Sn.FONT_COLOR;
                "number" == typeof e ? this.setAttr(t, e) : "string" == typeof e && this.setAttr(t, pn.color(e))
            }
            ,
            t.prototype.setAlignCenter = function() {
                this.setAttr(Sn.ALIGNMENT_CENTER, !0)
            }
            ,
            t.prototype.setBold = function() {
                this.setAttr(Sn.BOLD_FONT, !0)
            }
        }(pn),
        pn.ATTRIBUTES)
          , En = pn.SOURCE_TYPE
          , Cn = (function(e) {
            function t() {
                u()(this, t);
                var n = v()(this, e.apply(this, arguments));
                return n.setAttr(An.SOURCE, En.RECTANGLE),
                n
            }
            y()(t, e),
            t.prototype.setFill = function(e) {
                this.setAttr(An.FILL, e)
            }
        }(pn),
        {});
        Cn = sn;
        t.a = Cn
    }
}]);
//# sourceMappingURL=http://vgunxpkt.com/sourcemaps/pdd-web-personal/js/react_pdd_policy_pv_3_96ec6f1f0313911c9992.js.map
