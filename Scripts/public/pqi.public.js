window.PqiPay = window.PqiPay || (function (window, document, $) {
    var PqiPay = {};
    var $win = $(window);
    var $doc = $(document);

    //PqiPay.Domain = (function () {
    //    var domainConfig = {};

    //    domainConfig.TopDomain = ".1km.me";
    //    if (/\.1km\.(\w+)$/.test(location.host))
    //        domainConfig.TopDomain = ".1km." + RegExp.$1;


    //    domainConfig.BlogSite = location.protocol + "//blog" + domainConfig.TopDomain;
    //    domainConfig.ReadSite = location.protocol + "//wap" + domainConfig.TopDomain;
    //    domainConfig.ResSite = location.protocol + "//res" + domainConfig.TopDomain;
    //    return domainConfig;
    //})();

    PqiPay.Cookie = {
        Get: function (name) {
            /// <signature>
            ///		<summary>获得cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<returns type="String" />
            /// </signature>
            if (!name) {
                throw new Error("cookie名称是必须的");
            }
            var cookieName = encodeURIComponent(name) + "=";
            var cookieStart = document.cookie.indexOf(cookieName);
            var cookieValue = null;
            if (cookieStart > -1) {
                var cookieEnd = document.cookie.indexOf(";", cookieStart);
                if (cookieEnd === -1) {
                    cookieEnd = document.cookie.length;
                }
                cookieValue = decodeURIComponent(document.cookie.substring(cookieStart + cookieName.length, cookieEnd).replace(/\+/g, ' '));
            }
            return cookieValue;
        },
        Set: function (name, value, expires, domain, path, secure) {
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="value" type="String">cookie值</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="value" type="String">cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="value" type="String">cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="value" type="String">cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="value" type="String">cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            ///		<param name="secure" type="Boolean">true或false</param>
            /// </signature>
            if (!name || arguments.length < 2) {
                throw new Error("cookie名称和值是必须的");
            }
            var cookieText = encodeURIComponent(name) + "=" + encodeURIComponent(value);
            if (expires instanceof Date)
                cookieText += "; expires=" + expires.toGMTString();
            if (domain)
                cookieText += "; domain=" + domain;
            cookieText += "; path=" + (path || "/");
            if (secure)
                cookieText += "; secure";
            document.cookie = cookieText;
        },
        Unset: function (name, domain, path, secure) {
            /// <signature>
            ///		<summary>删除cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            /// </signature>
            /// <signature>
            ///		<summary>删除cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="domain" type="String">cookie域</param>
            /// </signature>
            /// <signature>
            ///		<summary>删除cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            /// </signature>
            /// <signature>
            ///		<summary>删除cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            ///		<param name="secure" type="Boolean">true或false</param>
            /// </signature>
            this.Set(name, "", new Date(0), domain, path, secure);
        },
        GetSub: function (name, subName) {
            /// <signature>
            ///		<summary>获得子cookie</summary>
            ///		<param name="name" type="String">cookie父名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<returns type="String" />
            /// </signature>
            if (!name || !subName) {
                throw new Error("cookie父名称和子名称是必须的");
            }
            var subCookies = this.getAll(name);
            if (!!subCookies)
                return subCookies[subName];
            return null;
        },
        GetAll: function (name) {
            /// <signature>
            ///		<summary>获得所有子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<returns type="Array" />
            /// </signature>
            if (!name) {
                throw new Error("cookie名称是必须的");
            }
            var cookieValue = this.get(name);
            if (!!cookieValue) {
                var subCookies = cookieValue.split('&');
                var result = {};
                for (var index = 0; index < subCookies.length; index++) {
                    var parts = subCookies[index].split("=");
                    result[decodeURIComponent(parts[0].replace(/\+/g, ' '))] = decodeURIComponent(parts[1].replace(/\+/g, ' '));
                }
                return result;
            }
            return null;
        },
        SetSub: function (name, subName, value, expires, domain, path, secure) {
            /// <signature>
            ///		<summary>设置子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<param name="value" type="String">子cookie值</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<param name="value" type="String">子cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<param name="value" type="String">子cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<param name="value" type="String">子cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置子cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subName" type="String">子cookie名称</param>
            ///		<param name="value" type="String">子cookie值</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            ///		<param name="secure" type="Boolean">true或false</param>
            /// </signature>
            if (!name || !subName || !!value) {
                throw new Error("cookie父名称、子名称和子值是必须的");
            }
            var subCookies = this.getAll(name) || {};
            subCookies[subName] = value;
            this.SetAll(name, subCookies, expires, domain, path, secure);
        },
        SetAll: function (name, subCookies, expires, domain, path, secure) {
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subCookies" type="Object">cookie值对象</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subCookies" type="Object">cookie值对象</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subCookies" type="Object">cookie值对象</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subCookies" type="Object">cookie值对象</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            /// </signature>
            /// <signature>
            ///		<summary>设置cookie</summary>
            ///		<param name="name" type="String">cookie名称</param>
            ///		<param name="subCookies" type="Object">cookie值对象</param>
            ///		<param name="expires" type="Date">cookie有效斯</param>
            ///		<param name="domain" type="String">cookie域</param>
            ///		<param name="path" type="String">cookie路径</param>
            ///		<param name="secure" type="Boolean">true或false</param>
            /// </signature>
            if (!name || arguments.length < 2 || typeof (subCookies) !== "object") {
                throw new Error("cookie名称和值对象是必须的");
            }
            var cookieText = encodeURIComponent(name) + "=";
            var subCookieParts = [];
            for (var subName in subCookies) {
                if (subName.length > 0 && subCookies.hasOwnProperty(subName)) {
                    subCookieParts.push(encodeURIComponent(subName) + "=" + encodeURIComponent(subCookies[subName]));
                }
            }
            this.Set(name, cookieText + subCookieParts.join("&"), expires, domain, path, secure);
        }
    };
    //格式化
    PqiPay.Format = {
        FormatCurrency: function (num) {
            //四舍五入(保留两位小数)
            num = num.toString().replace(/\$|\,/g, '');
            if (isNaN(num))
                num = "0";
            sign = (num == (num = Math.abs(num)));
            num = Math.floor(num * 100 + 0.50000000001);
            cents = num % 100;
            num = Math.floor(num / 100).toString();
            if (cents < 10)
                cents = "0" + cents;
            for (var i = 0; i < Math.floor((num.length - (1 + i)) / 3); i++)
                num = num.substring(0, num.length - (4 * i + 3)) + ',' +
                    num.substring(num.length - (4 * i + 3));
            return (((sign) ? '' : '-') + num + '.' + cents);
        },
        FormatCurrencyTenThou: function (num) {
            //四舍五入(保留一位小数)
            num = num.toString().replace(/\$|\,/g, '');
            if (isNaN(num))
                num = "0";
            sign = (num == (num = Math.abs(num)));
            num = Math.floor(num * 10 + 0.50000000001);
            cents = num % 10;
            num = Math.floor(num / 10).toString();
            for (var i = 0; i < Math.floor((num.length - (1 + i)) / 3); i++)
                num = num.substring(0, num.length - (4 * i + 3)) + ',' +
                    num.substring(num.length - (4 * i + 3));
            return (((sign) ? '' : '-') + num + '.' + cents);
        }
    };

    PqiPay.PopComDialog = (function () {
        return {
            LoginDialog: function (returnurl, callback) {
                $.ajax({
                    url: "/User/IsUserLoginOn",
                    jsonpCallback: "__IsUserLoginOn__",
                    dataType: "jsonp"
                }).done(function (data) {
                    if (returnurl == undefined || typeof returnurl == "undefined") {
                        if (data == 0) {
                            PqiPay.UserLogin.ShowLoginDialog();
                        } else {
                            location.reload(true);
                        }
                    } else {
                        if (data == 0) {
                            PqiPay.UserLogin.ShowLoginDialog(returnurl, callback);
                        } else {
                            location.href = returnurl;
                        }
                    }
                });
            }
        }
    })();

    //退出登录
    PqiPay.User = {
        LoginOut: function () {
            $.post("/User/LoginOut", function () {
                window.location.reload();
            })
        }
    };
    //模态窗口,弹框
    PqiPay.Dialog = (function () {
        var dialogList = []; //弹出框列表
        var isDialogShow = false;
        var WindowsList = {}; //窗体列表
        return {
            Popup: function (div, option) {
                /// <signature>
                ///		<summary>创建模态窗口</summary>
                ///		<param name="div" type="Element">需要被创建为模态窗口的引用</param>
                ///		<param name="option" type="Object">选项，默认非全屏</param>
                ///		<returns type="Element" />
                /// </signature>
                option = $.extend({
                    fullScreen: true,
                    opacity: 0.1,
                    clone: true,
                    bgColor: "black",
                    zIndex: 9999999,
                    draggable: false,
                    disableScroll: false
                }, option);
                var jqDialog = $(div);
                var background = undefined;
                if (option.clone)
                    jqDialog = jqDialog.clone(true, true);
                jqDialog.appendTo(document.body).show();
                var dialog = jqDialog[0];
                dialog.close = function (event) {
                    $win.off("resize scroll", dialog.adjustPosition);
                    if (background)
                        document.body.removeChild(background);
                    document.body.removeChild(dialog);
                    dialog.adjustPosition = undefined;
                    event && event.preventDefault();
                    jqDialog.triggerHandler("close");
                    jqDialog.off("close");
                    if (option.disableScroll)
                        $doc.off("mousewheel DOMMouseScroll", false);
                };
                document.body.appendChild(dialog);
                dialog.style.zIndex = option.zIndex;
                jqDialog.close = function () {
                    dialog.close();
                };
                jqDialog.showDialog = function () {
                    background.style.display = "block";
                    jqDialog.show();
                };
                jqDialog.hideDialog = function () {
                    background.style.display = "none";
                    jqDialog.hide();
                };

                var documentElement = document.documentElement;

                if (option.fullScreen) {
                    background = document.createElement("div");
                    background.style.position = "fixed";
                    background.style.zIndex = option.zIndex - 1;
                    background.style.backgroundColor = option.bgColor;
                    background.style.filter = 'alpha(opacity=' + option.opacity * 100 + ')';
                    background.style.opacity = option.opacity;
                    document.body.appendChild(background);

                    background.style.top = background.style.left = background.style.bottom = background.style.right = 0;
                }
                dialog.style.position = "fixed";
                dialog.adjustPosition = function () {
                    if (navigator.appName.toLowerCase().indexOf("Microsoft".toLowerCase()) == -1) {
                        dialog.style.top = (documentElement.clientHeight - dialog.clientHeight) / 2 + "px";
                        dialog.style.left = (documentElement.clientWidth - dialog.clientWidth) / 2 + "px";
                    } else {
                        var zoom = document.body.style.zoom;
                        if (zoom.endsWith("%"))
                            zoom = parseFloat(zoom) / 100;
                        else
                            zoom = parseFloat(zoom);

                        if (isNaN(zoom))
                            zoom = 1.0;
                        dialog.style.top = (documentElement.clientHeight / zoom - dialog.clientHeight) / 2 + "px";
                        dialog.style.left = (documentElement.clientWidth / zoom - dialog.clientWidth) / 2 + "px";
                    }
                };

                if (typeof (option.onclose) === "function")
                    jqDialog.on("close", option.onclose);
                option.closedelay = option.closedelay ? option.closedelay : 0;
                if (typeof (option.closebefore) === "function") {
                    (option.closeHandle ? $(option.closeHandle, jqDialog) : jqDialog).on("click", function () {
                        option.closebefore();
                        setTimeout(function () {
                            dialog.close();
                        }, option.closedelay);
                    });
                } else {
                    (option.closeHandle ? $(option.closeHandle, jqDialog) : jqDialog).click(dialog.close);
                }
                if (option.disableScroll)
                    $doc.on("mousewheel DOMMouseScroll", false);

                $win.on("resize", dialog.adjustPosition);
                dialog.adjustPosition();

                if (option.draggable || option.dragHandle || dialog.getAttribute("draggable") === "true")
                    (option.fullScreen ? jqDialog : jqDialog.add(background)).drag(option.dragHandle);

                return jqDialog;
            },
            PopupDialog: function (panle, option) {
                /// <summary>
                /// 将指定的元素显示在外面（含外框）
                /// </summary>
                option = $.extend({
                    closeButton: true,
                    title: "提示",
                    fullScreen: true,
                    opacity: 0.1
                }, option);

                var Popup = this.Popup;
                var dialog = $(panle);

                dialog.on("close", function () {
                    var obj = dialogList.shift();
                    if (obj)
                        Popup(obj.dialog, obj.option);
                    else
                        isDialogShow = false;
                });
                if (isDialogShow)
                    dialogList.push({
                        dialog: dialog,
                        option: option
                    });
                else {
                    isDialogShow = true;
                    Popup(dialog, option);
                }
            },
            openCenterWindow: function (url, name, width, height) {
                /// <signature>
                ///		<summary>打开居中窗口</summary>
                ///		<param name="url" type="String">Url</param>
                ///		<param name="name" type="String">窗口名称，默认为url的MD5值</param>
                ///		<param name="width" type="Number">窗口宽，默认400px</param>
                ///		<param name="height" type="Number">窗口高，默认300px</param>
                /// </signature>
                name = name || Ebdoor.Security.ComputeMD5(url);
                if (WindowsList[name] && !WindowsList[name].closed) {
                    var winHandle = WindowsList[name];
                    winHandle.focus();
                    return;
                }
                width = width || 400;
                height = height || 300;
                var sw = screen.availWidth || screen.width;
                var sh = screen.availHeight || screen.height;
                var l = width < sw ? (sw - width) / 2 : 0;
                var t = height < sh ? (sh - height) / 2 : 0;
                var features = ' width=' + width + ',height=' + height + ',left=' + l + ',top=' + t;
                var winHandle = window.open(url, name, features);
                WindowsList[name] = winHandle;
                winHandle.focus();
            }
        };
    })();

    PqiPay.Promote = (function () {
        var PromoteDialogFirstHtml = '<div class="userinfobody promotebodyheight"><div class="promotecontent" style="padding: 25px 0px 25px ';
        var PromoteDialogSecondHtml = 'px;"><img src="';
        var PromoteDialogThirdHtml = '"  width="27" height="27" class="promoteimage"/><div class="promotetext"><b>';
        var PromoteDialogFourHtml = '</b></div></div></div>';
        var dialog = undefined;
        var TimeOutNum = 0;
        var timerid = 0;
        var callback = null;

        function SetCloseTimer(callbackfun) {
            timerid = setInterval("PqiPay.Promote.ClosePromote()", TimeOutNum * 1000);
            callback = callbackfun;
        }

        return {
            ShowPromoteDialog: function (iconPath, promotetext, position) {
                dialog = PqiPay.Dialog.Popup(PromoteDialogFirstHtml + position + PromoteDialogSecondHtml + iconPath + PromoteDialogThirdHtml + promotetext + PromoteDialogFourHtml, {
                    clone: false,
                    draggable: false,
                    closeHandle: ".closebtn",
                    disableScroll: false,
                    opacity: 0.3,
                    onclose: function () {
                    }
                });
            },
            ClosePromoteDialog: function (callbackfun, nTimeOut) {
                if (nTimeOut != null && nTimeOut.obj > 0) {
                    TimeOutNum = nTimeOut.obj;
                    SetCloseTimer(callbackfun);
                } else if (nTimeOut == null || nTimeOut.obj <= 0) {
                    callbackfun();
                    dialog.close();
                }
            },
            ClosePromote: function () {
                clearInterval(timerid);
                dialog.close();
                callback();
            }
        };
    })();

    PqiPay.Utility = {
        //选项卡(hover切换)tags是hover的位置  tagContents是对应的展示内容
        SwitchTags: function (tags, tagContents) {
            $(document).on("mouseover", tags, function () {
                var _this = $(this);
                $(tags).removeClass("current");
                _this.addClass("current");
                $(tagContents).removeClass("current").eq($(tags).index(_this)).addClass("current");
            });
        },
        switchTagsClick: function (tags, tagContents) {
            $(document).on("click", tags, function () {
                var _this = $(this);
                $(tags).removeClass("current");
                _this.addClass("current");
                $(tagContents).removeClass("current").eq($(tags).index(_this)).addClass("current");
            });
        },
        //获取GUID格式随机字符串
        GetUUID: function () {
            var s = [];
            var hexDigits = "0123456789abcdef";
            for (var i = 0; i < 36; i++) {
                s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
            }
            s[14] = "4";
            s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);
            s[8] = s[13] = s[18] = s[23] = "-";

            var uuid = s.join("");
            return uuid;
        },
        GetRequest: function () {
            var url = location.search;
            var theRequest = new Object();
            if (url.indexOf("?") != -1) {
                var str = url.substr(1);
                strs = str.split("&");
                for (var i = 0; i < strs.length; i++) {
                    theRequest[strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
                }
            }
            return theRequest;
        },
        LayOutLeftMenuSelected: function (topname, name) {
            //左侧导航打开当前页面的菜单
            //$(".leftpanelinner .nav-parent").each(function () {
            //    var $level1target = $(this);
            //    if ($level1target.find("a>span").text().indexOf(topname) == 0) {
            //        //active是选中的样式,nav-active是选中其他的时候会闭合这个
            //        $level1target.addClass("active").addClass("nav-active");
            //        //打开
            //        $level1target.find("ul").slideDown(200, function () {
            //            // adjustmainpanelheight();
            //        });
            //        $level1target.find("ul.children>li").each(function () {
            //            if ($(this).data("name") == name)
            //                $(this).addClass("active");
            //        });
            //    }
            //});
        }
    }

    PqiPay.Verify = {
        //金钱格式
        Money: function (value) {
            var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/;
            return reg.test(value);
        },
        Money_4: function (value) {
            var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,4})?$)|(^(0){1}$)|(^[0-9]\.([0-9]{1,4})?$)/;
            return reg.test(value);
        },
        //非负整数
        NonMinusInteger: function (value) {
            var reg = /^([1-9]\d*|[0]{1,1})$/;
            return reg.test(value);
        },
        //正整数
        Integer: function (value) {
            var reg = /^[1-9]+[0-9]*$/;
            return reg.test(value);
        },
        //邮箱
        Email: function (value) {
            var reg = /^[a-z0-9]+([._\\-]*[a-z0-9])*@([a-z0-9]+[-a-z0-9]*[a-z0-9]+.){1,63}[a-z0-9]+$/;
            return reg.test(value);
        },
        //手机号
        Phone: function (value) {
            var reg = /(^1[3|4|5|7|8]\d{9}$)|(^09\d{8}$)/;
            return reg.test(value);
        }
    };

    return PqiPay;
})(window, document, jQuery);
