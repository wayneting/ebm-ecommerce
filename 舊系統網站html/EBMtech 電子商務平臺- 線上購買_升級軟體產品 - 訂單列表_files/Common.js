var COMMON = {
    AjaxErrorText: "AjaxError:",
    SessionCheckUrl: ""
};

$(function() {
    //修正ie 空div高度問題
    if (IsMSIE67()) {
        $("div:empty").each(function() {
            $(this).addClass("FIX_IE_DIV_HEIGHT");
        });
    };
});

function IsMSIE67() {
    return (!$.support.style && $.browser.msie != 'undefined' && $.browser.msie)
}

function IsMSIE6() {
    return (IsMSIE67() && ($.browser.version == "6.0"));
}

function IsMobileBrowser() {
    var uagent = navigator.userAgent.toLowerCase();
    if (uagent.search("mobile") > -1) return true;
    if (uagent.search("android") > -1) return true;
    if (uagent.search("iphone") > -1) return true;
    if (uagent.search("ipad") > -1) return true;
    return false;
}

function HTMLEncode(stringForEncode) {
    return $("<div/>").text(stringForEncode).html();
}
function HTMLDecode(stringForDecode) {
    return $("<textarea/>").html(stringForDecode).val();
}

function ReloadPage(ajaxContext) {
    ShowModalMessageLoading();
    window.location.href = window.location.href; //not include POST data
}

//ie使用location.href跳轉，會無法紀錄Urlreferrer，故需特別處理
function RedirectTo(url) {
    ShowModalMessageLoading();
    if ($.browser.msie) {
        var referLink = document.createElement('a');
        referLink.href = url;
        document.body.appendChild(referLink);
        referLink.click();
    } else {
        window.location.href = url; //not include POST data
    }
}

function ConfirmBeforeCall(confirmText, callfunc) {
    if (confirm(confirmText) == true) {
        if ((callfunc != null) && (callfunc != undefined)) {
            callfunc();
        }
    }
}

function ToThoundCommaFormat(num) {
    num = num + "";
    if (num.length > 3) {
        var re = /(-?\d+)(\d{3})/;
        while (re.test(num)) {
            num = num.replace(re, "$1,$2");
        }
    }
    return num;
}


function jQueryAjaxSuccess_ResultIsJSON(data, callback) {
    var result = data; //CJHTool.Result
    CloseModalMessage();
    if (result.OK) {
        if ((callback != null) && (callback != undefined)) {
            callback();
        }
    }
    else {
        ShowModalMessageAlert(result.ErrorDescription);
    }
}

function jQueryAjaxSuccess_ResultIsHTML(data, callback) {
    $("#jQdialog-content")[0].innerHTML = data;
    CloseModalMessage();
    if ((callback != null) && (callback != undefined)) {
        callback();
    }
}

function jQueryAjaxFail(request, status, error) {
    CloseDialog();
    CloseModalMessage();
    ShowModalMessageAlert(COMMON.AjaxErrorText + status);
}

function AjaxSuccessWithDialog(ajaxContext, callback) {
    var result = ajaxContext.get_object(); //CJHTool.Result
    CloseModalMessage();
    if (result.OK) {
        CloseDialog();
        if ((callback != null) && (callback != undefined)) {
            callback();
        }
    }
    else {
        ShowAlertTextOnDialog(result.ErrorDescription);
    }
}

function AjaxFail(ajaxContext) {
    CloseDialog();
    CloseModalMessage();
    alert(COMMON.AjaxErrorText + ajaxContext.get_data());
}

function SessionCheck() {
    var checkOK = false;
    $.ajax({
        async: false,
        url: COMMON.SessionCheckUrl,
        type: "POST",
        data: null,
        dataType: "json",
        success: function(result) {
            if (result != true) {
                ReloadPage();
            }
            else {
                checkOK = true;
            }
        }
    });
    return checkOK;
}