
// AJAX  方法
// Url 请求地址
// Data == 需要获取值的标签 ID  
// Func 请求完成执行函数
// DataByName == 需要获取值的标签 Name 属性   注：该参数  一般只用来  获取 单选或复选框的值  其它 不推荐使用
// GetType  == 该参数 目前 不推荐使用
function CuAjax(UrlType, Data, Func, DataByName, GetType) {

    if (UrlType == null)
        return;

    var CusAjax;

    if (window.XMLHttpRequest) {                 
        CusAjax = new XMLHttpRequest();                       // 用于兼容 IE7+, Firefox, Chrome, Opera, Safari  游览器
    }
    else {                                     
        CusAjax = new ActiveXObject("Microsoft.XMLHTTP");     // 用于兼容 IE6, IE5 游览器
    }

    if (CusAjax == null) {
        Console.log('AJAX 对象 实例化失败。');
        return;
    }

    CusAjax.onreadystatechange = function () {
        if (CusAjax.readyState == 4 && CusAjax.status == 200) {
            try {
                return Func(JSON.parse(CusAjax.responseText));  // 将返回的数据 转转换成 JSON  格式返回
            } catch (ex){
                return Func(CusAjax.responseText);   // 数据 无法返回 JSON  则直接返回 原始 数据
            }
        }
    };

    // 判断输入的 参数  是否为数组
    if (isArray(UrlType)) 
        CusAjax.open(UrlType[1], UrlType[0], true);
    else
        CusAjax.open('POST', UrlType, true);

    CusAjax.setRequestHeader("Content-type", "application/x-www-form-urlencoded");

    CusAjax.send(GetDataStr(Data, DataByName, GetType)); // 请求传值
}

// 返回处理完成的数据
function GetDataStr(data, databyname, GetType) {

    var RetData='';

    if (data != null) {
        for (var i in data) {
            RetData += '' + data[i] + '=' + GetValue(data[i], null, GetType) + '&';
        }
    }

    if (databyname != null) {
        for (var i in databyname) {
            RetData += '' + databyname[i] + '=' + GetValue(null, databyname[i], GetType) + '&';
        }
    }

    var _RetData = RetData.replace("undefined", "")

    return _RetData;
}

// 更具 Id  或 Name 获取对应值
function GetValue(id, databyname, GetType) {

    var RetValue = '';

    if (id != null) {

        var Valu = this.document.getElementById(id);

        if (GetType === null || GetType === '' || GetType === undefined || GetType === 'Val' || GetType === 'val') {
            RetValue = Valu.value;
        } else if (GetType === 'Txt' || GetType === 'txt') {
            RetValue = Valu.innerText;
        } else if (GetType === 'Html' || GetType === 'html') {
            RetValue = Valu.innerHTML;
        }
    }

    if (databyname != null) {

        var Str = document.getElementsByName(databyname);

        var s = 0;

        for (var a in Str) {

            if (Str[a].checked) {

                if (s == 0) {
                    RetValue +=Str[a].value;
                } else {
                    RetValue += '&'+databyname+'='+ Str[a].value;
                }
                s++;
            }
        }
    }
    
    return RetValue;
}

// 用于检测 输入参数  是否为数组
function isArray(arr) {
    if (arr) {
        return arr instanceof Array;
    }
    return false;
}

// --------------------------------------------------------------------------------- 基于 JQ 封装 AJAX 

// Url == 接口地址
// data == id 数组
// fun == 回调函数
// databyname == Name 数组
// keyData == 主动传入值
function CuAjaxJQ(Url, data, fun, databyname, keyData) {

    var _data = GetDataStrJQ(data, databyname, "");

    if (keyData != null && keyData != '' && keyData != undefined) {
        var _keydata = JSON.stringify(keyData);

        _keydata = _keydata.replace('{', '');

        _keydata = _keydata.replace('}', '');

        _data = _keydata + ',' + _data;
    }

    $.post(Url, _data, function (data) {
         return fun(data);
    });
}

// 返回处理完成的数据
function GetDataStrJQ(data, databyname, GetType) {

    var RetData = '';

    if (data != null) {
        for (var i in data) {
            RetData += '' + data[i] + ':' + GetValueJQ(data[i], null, GetType) + ',';
        }
    }

    if (databyname != null) {
        for (var i in databyname) {
            RetData += '' + databyname[i] + ':' + GetValueJQ(null, databyname[i], GetType) + ',';
        }
    }

    var _RetData = RetData.replace("undefined", "")

    return _RetData;
}
// 返回处理完成的数据
function GetDataStrJQ(data, databyname, GetType) {

    var RetData = '';

    if (data != null) {
        for (var i in data) {
            RetData += '"' + data[i] + '":"' + GetValueJQ(data[i], null, GetType) + '",';
        }
    }

    if (databyname != null) {
        for (var i in databyname) {
            RetData += '"' + databyname[i] + '":"' + GetValueJQ(null, databyname[i], GetType) + '",';
        }
    }

    var _RetData = RetData.replace("undefined", "")

    return _RetData;
}

// 更具 Id  或 Name 获取对应值
function GetValueJQ(id, databyname, GetType) {

    var RetValue = '';

    if (id != null) {

        var Valu = this.document.getElementById(id);

        if (GetType === null || GetType === '' || GetType === undefined || GetType === 'Val' || GetType === 'val') {
            RetValue = Valu.value;
        } else if (GetType === 'Txt' || GetType === 'txt') {
            RetValue = Valu.innerText;
        } else if (GetType === 'Html' || GetType === 'html') {
            RetValue = Valu.innerHTML;
        }
    }

    if (databyname != null) {

        var Str = document.getElementsByName(databyname);

        var s = 0;

        for (var a in Str) {

            if (Str[a].checked) {

                if (s == 0) {
                    RetValue += Str[a].value;
                } else {
                    RetValue += '","' + databyname + '":"' + Str[a].value;
                }
                s++;
            }
        }
    }

    return RetValue;
}











