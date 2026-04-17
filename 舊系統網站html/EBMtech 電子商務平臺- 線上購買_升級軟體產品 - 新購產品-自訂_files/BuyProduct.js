var Static = {
    $BUYPRODUCT_SIDEBAR_WARPPER: null,
    $BUYPRODUCT_SIDEBAR: null,
    $BUYPRODUCT_UPDATETOTAL_URL: null,
    $BUYPRODUCT_SERIAL_NUMBER: null,
    $BUYPRODUCT_PRODUCT_ID: null,
    $MODULE_WARPPERS: null,
    $ISUPGRADE_CHECKBOX: null,
    $TOTAL_BUYOUTLICENSE: null,
    $USEDAYLICENSE_CHECKBOX:null,
    $LICENSE_EXPIREDDATE:null,
    $REMAIN_DAYLICENSE_COUNT_TEXTBOX: null,
    $OLDPRICE_DAYLICENSE:null,
    $PRICE_DAYLICENSE:null,
    $PRICE_UPGRADECOST_DAYLICENSE:null,
    $TOTAL_OLDTOTAL:null,
    $TOTAL_NEWTOTAL:null,
    $TOTAL_UPGRADECOST: null,
    $DAYLICENSE_TOTAL_WARPPER: null,
    $HAS_LICENSE_EXPIREDDATE_WARPPER: null,
    $NORMAL_UPGRADE_TOTAL_WARPPER: null,
    JAVAModuleInfos: null,
    $BUYPRODUCT_USEPRODUCTSET_URL: null,
    $PRODUCTSET_SOURCE_KEY:null,
    $PRODUCTSET_EDITMODE:null,
    $PRODUCTSET_SELECT_URL:null,
    $PRODUCTSET_EDIT_URL:null
};

$(function() {
    //for ie67 speedup
    Static.$BUYPRODUCT_SIDEBAR_WARPPER = $("#BUYPRODUCT_SIDEBAR_WARPPER");
    Static.$BUYPRODUCT_SIDEBAR = $("#BUYPRODUCT_SIDEBAR");
    Static.$BUYPRODUCT_UPDATETOTAL_URL = $("#BUYPRODUCT_UPDATETOTAL_URL");
    Static.$BUYPRODUCT_SERIAL_NUMBER = $("#BUYPRODUCT_SERIAL_NUMBER");
    Static.$BUYPRODUCT_PRODUCT_ID = $("#BUYPRODUCT_PRODUCT_ID");
    Static.$MODULE_WARPPERS = $("#BUYPRODUCT_MODULES_WARPPER div.MODULE_WARPPER");
    Static.$ISUPGRADE_CHECKBOX = $("input[id='IsUpgrade']:checkbox");
    Static.$USEDAYLICENSE_CHECKBOX = $("input[id='UseDayLicense']:checkbox");
    Static.$TOTAL_BUYOUTLICENSE = $("#BUYPRODUCT_SIDEBAR div.TOTAL_BUYOUTLICENSE");
    Static.$LICENSE_EXPIREDDATE = $("#BUYPRODUCT_SIDEBAR div.LICENSE_EXPIREDDATE");
    Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX = $("#BUYPRODUCT_SIDEBAR div.REMAIN_DAYLICENSE_COUNT input:text");
    Static.$OLDPRICE_DAYLICENSE = $("#BUYPRODUCT_SIDEBAR div.OLDPRICE_DAYLICENSE");
    Static.$PRICE_DAYLICENSE = $("#BUYPRODUCT_SIDEBAR div.PRICE_DAYLICENSE");
    Static.$PRICE_UPGRADECOST_DAYLICENSE = $("#BUYPRODUCT_SIDEBAR div.PRICE_UPGRADECOST_DAYLICENSE");
    Static.$TOTAL_OLDTOTAL = $("#BUYPRODUCT_SIDEBAR div.TOTAL_OLDTOTAL");
    Static.$TOTAL_NEWTOTAL = $("#BUYPRODUCT_SIDEBAR div.TOTAL_NEWTOTAL");
    Static.$TOTAL_UPGRADECOST = $("#BUYPRODUCT_SIDEBAR div.TOTAL_UPGRADECOST");
    Static.$DAYLICENSE_TOTAL_WARPPER = $("#BUYPRODUCT_SIDEBAR div.DAYLICENSE_TOTAL_WARPPER");
    Static.$HAS_LICENSE_EXPIREDDATE_WARPPER = $("#BUYPRODUCT_SIDEBAR div.HAS_LICENSE_EXPIREDDATE_WARPPER");
    Static.$NORMAL_UPGRADE_TOTAL_WARPPER = $("#BUYPRODUCT_SIDEBAR div.NORMAL_UPGRADE_TOTAL_WARPPER");
    Static.$BUYPRODUCT_USEPRODUCTSET_URL = $("#BUYPRODUCT_USEPRODUCTSET_URL");
    Static.$PRODUCTSET_SOURCE_KEY = $("#PRODUCTSET_SOURCE_KEY");
    Static.$PRODUCTSET_EDITMODE = $("#PRODUCTSET_EDITMODE");
    Static.$PRODUCTSET_SELECT_URL = $("#PRODUCTSET_SELECT_URL");
    Static.$PRODUCTSET_EDIT_URL = $("#PRODUCTSET_EDIT_URL");

    Static.JAVAModuleInfos = {};

    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr("id");

        var LinkTitle = ID.substring(7) + " "
        + $.trim($("div.MODULE_NAME", this).text())
        + "\r\n"
        + $.trim($("div.MODULE_DESCRIPTION", this).text());
        $("a[href='#" + ID + "-ANCHOR']").attr("title", LinkTitle);

        var ModuleObject = new Object();
        ModuleObject.$DIV = $(this);
        ModuleObject.$CheckBox = $(this).find("div.MODULE_CHECKBOX_WARPPER input:checkbox");
        ModuleObject.$AmountTextBox = $(this).find("div.MODULE_AMOUNT_TEXTBOX_WARPPER input:text");
        ModuleObject.$UnitPriceDiv = $(this).find("div.UNITPRICE");
        ModuleObject.$SubtotalDiv = $(this).find("div.SUBTOTAL");
        ModuleObject.$AlreadyOrderAmountDiv = $(this).find("div.ALREADY_ORDER_AMOUNT");
        ModuleObject.$PreOrderLinks = $("div.PREORDER_NOTE a[href='#" + ID + "-ANCHOR']");
        ModuleObject.$AgainstOrderLinks = $("div.AGAINSTORDER_NOTE a[href='#" + ID + "-ANCHOR']");
        ModuleObject.IsNecessary = $(this).find("input[name$='.IsNecessary']:hidden").val();

        Static.JAVAModuleInfos[ID] = ModuleObject;

        ModuleObject.$CheckBox.click(function() {
            UpdatePrice();
        });

        ModuleObject.$AmountTextBox.change(function() {
            UpdatePrice();
        });
    });

    Static.$USEDAYLICENSE_CHECKBOX.click(function() {
        UpdatePrice(false, true);
    });

    Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX.change(function() {
        UpdatePrice();
    });

    UpdatePrice();

    $('form').keypress(function(event) { return event.keyCode != 13; }); //禁止Enterkey submit
    $('form').submit(function() {
        //強制所有checkbox複製checked資料到對應的hidden field內
        $("input:checkbox").each(function() {
            var checked = ($(this).attr("checked") == true);
            $("input:hidden[name=" + $(this).attr("name") + "]").val(checked);
        });
    });

      //暫時不使用，因為會有double-encoding的問題
//    $("#jQdialog-content form").live(
//        "submit", //送出前強制所有textbox做html encode
//        function(event) {           
//            $(this).find("input:text").each(function() {
//                $(this).val(HTMLEncode($(this).val()));
//            });
//        }
//    );

    //SIDEBAR處理
    var EnabledSidebarAutoFloat = !IsMSIE6() && !IsMobileBrowser();
    if (EnabledSidebarAutoFloat) {
        var top = Static.$BUYPRODUCT_SIDEBAR.offset().top - parseFloat(Static.$BUYPRODUCT_SIDEBAR.css('margin-top').replace(/auto/, 0));
        $(window).scroll(function(event) {
            // what the y position of the scroll is
            var y = $(this).scrollTop();
            var sidebarbtm = Static.$BUYPRODUCT_SIDEBAR.offset().top + Static.$BUYPRODUCT_SIDEBAR.innerHeight();
            var warpperbtm = Static.$BUYPRODUCT_SIDEBAR_WARPPER.offset().top + Static.$BUYPRODUCT_SIDEBAR_WARPPER.outerHeight()
                                    + 20 //去除top-10的影響
            var gap = warpperbtm - sidebarbtm;
            if (gap > 0) {
                gap = 0;
            }
            var gapvalue = gap + "px";

            // whether that's below the form
            if (y >= top) {
                // if so, ad the fixed class
                Static.$BUYPRODUCT_SIDEBAR.addClass('POSFIX');
                Static.$BUYPRODUCT_SIDEBAR.css('top', gapvalue);
            } else {
                // otherwise remove it
                Static.$BUYPRODUCT_SIDEBAR.removeClass('POSFIX');
                Static.$BUYPRODUCT_SIDEBAR.css('top', '0px');
            }
        });
    }
});

function EnableModule(mObj) {
    mObj.$DIV.removeClass("BGCOLOR_DISABLED");
    if (mObj.IsNecessary.toLowerCase() != "true") {
        mObj.$CheckBox.removeAttr("disabled");
    }
}
function DisableModule(mObj) {
    mObj.$DIV.addClass("BGCOLOR_DISABLED");
    mObj.$CheckBox.attr("disabled", "disabled");
    mObj.$CheckBox.attr("checked",false);
    UnselectMoudle(mObj);
}
function SelectModule(mObj) {
    mObj.$DIV.addClass("BGCOLOR_SELECTED")
             .addClass("COLOR_BLACK");
}
function UnselectMoudle(mObj) {
    mObj.$DIV.removeClass("BGCOLOR_SELECTED")
             .removeClass("COLOR_BLACK");
}

function ShowAnchorStatus() {
    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr("id");
        var mObj = Static.JAVAModuleInfos[ID];
        var RealID = $(this).attr("id").substring(7);
        mObj.$PreOrderLinks.each(function() {
            if (IsChecked_OR_Ordered(ID) == true) {
                $(this).parent()
                   .removeClass("RedLink")
                   .addClass("GreenLink"); //已購買(綠)
                $(this).text(RealID + EBMECText.HasBought);
            }
            else {
                $(this).parent()
                   .removeClass("GreenLink")
                   .addClass("RedLink");   //未購買(紅)
                $(this).text(RealID + EBMECText.NotBoughtYet);
            }
        });

        mObj.$AgainstOrderLinks.each(function() {
            if (IsChecked_OR_Ordered(ID) == true) {
                $(this).parent()
                       .removeClass("GreenLink")
                       .addClass("RedLink"); //已購買(紅)
                $(this).text(RealID + EBMECText.HasBought);
            }
            else {
                $(this).parent()
                       .removeClass("RedLink")
                       .addClass("GreenLink"); //未購買(綠)
                $(this).text(RealID + EBMECText.NotBoughtYet);
            }
        });
    });
}

function IsChecked_OR_Ordered(ID) {
    var mObj = Static.JAVAModuleInfos[ID];
    var checked = mObj.$CheckBox.attr("checked");
    if (checked) {
        return checked;
    } else {
        return parseInt(mObj.$AlreadyOrderAmountDiv.text()) > 0;
    }
}

function UpdateModuleSelectedList() {
    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr("id");
        var mObj = Static.JAVAModuleInfos[ID]

        var miniID = ID + "-MINI-SELECTED";
        var MINIWarpper = $("#" + miniID);

        var IsChanged = false;

        //update order amount
        var ModuleOrderAmount = mObj.$AmountTextBox.val().toString();
        var MiniOrderAmountDiv = $(".ORDER-AMOUNT", MINIWarpper);
        var MiniOrderAmount = MiniOrderAmountDiv.text();
        //set value
        MiniOrderAmountDiv.text(ModuleOrderAmount);
        //compare
        if (ModuleOrderAmount != MiniOrderAmount) {
            IsChanged = true;
        }

        //set show or hide
        var IsChecked = mObj.$CheckBox.attr("checked");
        var IsVisible = !MINIWarpper.hasClass("HIDE");
        var SetToVisible = false;
        if (IsChecked != IsVisible) {
            if (IsChecked) {
                MINIWarpper.removeClass("HIDE");
                IsChanged = true;
                SetToVisible = true;
            } else {
                //not checked - need remove;
                MINIWarpper.addClass("HIDE");
                SetToVisible = false;
            }
        }
        if (IsChanged && SetToVisible) {
            MINIWarpper.show("highlight", { color: 'yellow' }, 2000, null);
        }
    });
}

function UpdatePrice(ShowProgress, ShowDayLicenseHighlight) {

    if (!SessionCheck()) {
        return;
    }

    var url = Static.$BUYPRODUCT_UPDATETOTAL_URL.text();

    var pInfo = GetCountTotalRequestObject();

    $.ajax({
        type: "POST",
        traditional: true,
        url: url,
        data: pInfo,
        dataType: "json",
        beforeSend: function() {
            if (ShowProgress == true) {
                ShowModalMessageComputing();
            }
            else {
                Static.$TOTAL_UPGRADECOST.hide();
                Static.$PRICE_DAYLICENSE.hide();
                Static.$PRICE_UPGRADECOST_DAYLICENSE.hide();
            }
        },
        complete: function() {
            if (ShowProgress == true) {
                CloseModalMessage();
            } else {
                Static.$TOTAL_UPGRADECOST.show();
                Static.$PRICE_DAYLICENSE.show();
                Static.$PRICE_UPGRADECOST_DAYLICENSE.show();
            }
        },
        success: function(result) {
            ShowCountTotalResult(result.Data, ShowDayLicenseHighlight);
        }
    });
}

function UseProductSet(key,type) {

    if (!SessionCheck()) {
        return;
    }

    var url = Static.$BUYPRODUCT_USEPRODUCTSET_URL.text();
    var pInfo = GetCountTotalRequestObject();
    pInfo["ProductSetKey"] = key;
    pInfo["UseType"] = type;

    $.ajax({
        type: "POST",
        traditional: true,
        url: url,
        data: pInfo,
        dataType: "json",
        beforeSend: function() {
            ShowModalMessageHandling();
        },
        complete: function() {
            CloseDialog();
            CloseModalMessage();
        },
        success: function(result) {
            ShowCountTotalResult(result.Data, true);
        }
    });
}

function GetCountTotalRequestObject() {
    var pInfo = {
        SerialNumber: Static.$BUYPRODUCT_SERIAL_NUMBER.text(),
        ID: Static.$BUYPRODUCT_PRODUCT_ID.text(),
        UseDayLicense: Static.$USEDAYLICENSE_CHECKBOX.attr("checked"),
        RemainDayLicenseCount: Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX.val(),
        IsUpgrade: Static.$ISUPGRADE_CHECKBOX.attr("checked")
    };

    Static.$MODULE_WARPPERS.each(function(i) {
        var ID = $(this).attr('id');
        var ModuleID = ID.substring(7);
        var mObj = Static.JAVAModuleInfos[ID];
        var Selected = mObj.$CheckBox.attr("checked");
        var OrderAmount = mObj.$AmountTextBox.val();
        pInfo["ModuleInfos[" + i + "].ID"] = ModuleID;
        pInfo["ModuleInfos[" + i + "].Selected"] = Selected;
        pInfo["ModuleInfos[" + i + "].OrderAmount"] = OrderAmount;
    });

    return pInfo;
}

function ShowCountTotalResult(info, ShowDayLicenseHighlight) {

    for (i = 0; i < info.ModuleInfos.length; i++) {
        var m = info.ModuleInfos[i];
        var DivID = "MODULE-" + m.ID;

        var mObj = Static.JAVAModuleInfos[DivID];

        if (m.AllowOrder) {
            EnableModule(mObj);
        }
        else {
            DisableModule(mObj);
        }       

        mObj.$CheckBox.attr("checked", m.Selected);
        mObj.$AmountTextBox.val(m.OrderAmount);

        if (m.Selected && m.OrderAmount > 0) {
            SelectModule(mObj);
            mObj.$AmountTextBox.show();
        } else {
            UnselectMoudle(mObj);
            mObj.$AmountTextBox.hide();
        }
        mObj.$UnitPriceDiv.text(ToThoundCommaFormat(m.Price));
        //mObj.$UnitPriceDiv.text('QW');
        mObj.$SubtotalDiv.text(ToThoundCommaFormat(m.Subtotal));
    }

    Static.$TOTAL_BUYOUTLICENSE.text(ToThoundCommaFormat(info.TotalForBuyoutLicense));
    Static.$USEDAYLICENSE_CHECKBOX.attr("checked", info.UseDayLicense);
    Static.$LICENSE_EXPIREDDATE.text(info.LicenseExpiredDateString);
    Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX.val(info.RemainDayLicenseCount);
    Static.$OLDPRICE_DAYLICENSE.text(ToThoundCommaFormat(info.OldUnitPriceForDayLicense));
    Static.$PRICE_DAYLICENSE.text(ToThoundCommaFormat(info.UnitPriceForDayLicense));
    Static.$PRICE_UPGRADECOST_DAYLICENSE.text(ToThoundCommaFormat(info.UpgradeCostForDayLicense));
    Static.$TOTAL_OLDTOTAL.text(ToThoundCommaFormat(info.OldTotal));
    Static.$TOTAL_NEWTOTAL.text(ToThoundCommaFormat(info.NewTotal));
    Static.$TOTAL_UPGRADECOST.text(ToThoundCommaFormat(info.UpgradeCost));

    if (info.UseDayLicense) {
        if (ShowDayLicenseHighlight) {
            Static.$DAYLICENSE_TOTAL_WARPPER.show("highlight", null, 3000, null);
        } else {
            Static.$DAYLICENSE_TOTAL_WARPPER.show();
        }

        if (info.HasLicenseExpiredDate) {
            Static.$HAS_LICENSE_EXPIREDDATE_WARPPER.show();
        } else {
            Static.$HAS_LICENSE_EXPIREDDATE_WARPPER.hide();
        }

        Static.$NORMAL_UPGRADE_TOTAL_WARPPER.hide();
    } else {
        Static.$DAYLICENSE_TOTAL_WARPPER.hide();
        Static.$NORMAL_UPGRADE_TOTAL_WARPPER.show();
    }

    ShowAnchorStatus();

    UpdateModuleSelectedList();
}

function ToggleNotChecked_OR_OrderedModule(Show) {
    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr("id");
        if (IsChecked_OR_Ordered(ID) != true) {
            $(this).toggle(Show);
        }
    });
}

function AddProductSet(IsAdmin) {

    if (!SessionCheck()) {
        return;
    }

    var url = Static.$PRODUCTSET_EDIT_URL.text();
    var dialogTitle = EBMECText.ProductSet_Add;
    if(IsAdmin.toString() == "true"){
        dialogTitle = EBMECText.ProductSet_AdminAdd;
    }
    
    var editMode = Static.$PRODUCTSET_EDITMODE.text();

    var RequestInfo = {
        ProductID: Static.$BUYPRODUCT_PRODUCT_ID.text(),
        UseDayLicense: Static.$USEDAYLICENSE_CHECKBOX.attr("checked"),
        DayLicenseCount: Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX.val(),
        ProductSetEditMode: editMode
    };

    var num = 0;
    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr('id');
        var ModuleID = ID.substring(7);
        var mObj = Static.JAVAModuleInfos[ID];
        var Selected = mObj.$CheckBox.attr("checked");
        var OrderAmount = 0;
        if (Selected) {
            OrderAmount = mObj.$AmountTextBox.val();
            RequestInfo["ModuleInfos[" + num + "].ModuleID"] = ModuleID;
            RequestInfo["ModuleInfos[" + num + "].OrderAmount"] = OrderAmount;
            num++;
        }
    });

    $.ajax({
        type: "POST",
        traditional: true,
        url: url,
        data: RequestInfo,
        dataType: "html", //back from server
        beforeSend: function() {
            ShowModalMessageLoading();
        },
        error: function() {
            CloseModalMessage();
        },
        success: function(result) {
            CloseModalMessage();
            $("#jQdialog-content")[0].innerHTML = result;
            var buttons = {};
            buttons[EBMECText.Save] =
                function() {
                    $("#jQdialog-content form :submit").each(function() {
                        $(this).click();
                    });
                }
            buttons[EBMECText.Cancel] =
                function() {
                    $(this).dialog('close');
                }
            ShowModalDialog('auto', dialogTitle, buttons);
            //用Dialog顯示會直接叫用script，所以不需要再次call javascript(下面這行可以略過)
            //Sys.Mvc.FormContext.OnSuccessEnableClientValidation(ajaxContext);
            //只要呼叫_Application_Load讓驗證機制載入設定值即可
            Sys.Mvc.FormContext._Application_Load();
        }
    });
}

function EditProductSet(IsAdmin) {

    if (!SessionCheck()) {
        return;
    }

    var url = Static.$PRODUCTSET_EDIT_URL.text();
    var dialogTitle = EBMECText.ProductSet_Edit;
    if (IsAdmin.toString() == "true") {
        dialogTitle = EBMECText.ProductSet_AdminEdit;
    }
    
    var editMode = Static.$PRODUCTSET_EDITMODE.text();

    var RequestInfo = {
        ProductSetKey: Static.$PRODUCTSET_SOURCE_KEY.text(),
        UseDayLicense: Static.$USEDAYLICENSE_CHECKBOX.attr("checked"),
        DayLicenseCount: Static.$REMAIN_DAYLICENSE_COUNT_TEXTBOX.val(),
        ProductSetEditMode: editMode
    };

    var num = 0;
    Static.$MODULE_WARPPERS.each(function() {
        var ID = $(this).attr('id');
        var ModuleID = ID.substring(7);
        var mObj = Static.JAVAModuleInfos[ID];
        var Selected = mObj.$CheckBox.attr("checked");
        var OrderAmount = 0;
        if (Selected) {
            OrderAmount = mObj.$AmountTextBox.val();
            RequestInfo["ModuleInfos[" + num + "].ModuleID"] = ModuleID;
            RequestInfo["ModuleInfos[" + num + "].OrderAmount"] = OrderAmount;
            num++;
        }
    });

    $.ajax({
        type: "POST",
        traditional: true,
        url: url,
        data: RequestInfo,
        dataType: "html", //back from server
        beforeSend: function() {
            ShowModalMessageLoading();
        },
        error: function() {
            CloseModalMessage();
        },
        success: function(result) {
            CloseModalMessage();
            $("#jQdialog-content")[0].innerHTML = result;
            var buttons = {};
            buttons[EBMECText.Save] =
                function() {
                    $("#jQdialog-content form :submit").each(function() {
                        $(this).click();
                    });
                }
            buttons[EBMECText.Cancel] =
                function() {
                    $(this).dialog('close');
                }
            ShowModalDialog('auto', dialogTitle, buttons);
            //用Dialog顯示會直接叫用script，所以不需要再次call javascript(下面這行可以略過)
            //Sys.Mvc.FormContext.OnSuccessEnableClientValidation(ajaxContext);
            //只要呼叫_Application_Load讓驗證機制載入設定值即可
            Sys.Mvc.FormContext._Application_Load();
        }
    });
}

function SelectProductSet(IsAdmin) {

    if (!SessionCheck()) {
        return;
    }
    
    var url = Static.$PRODUCTSET_SELECT_URL.text();
    var dialogTitle = EBMECText.ProductSet_Select;

    $.ajax({
        type: "POST",
        traditional: true,
        url: url,
        data: null,
        dataType: "html", //back from server
        beforeSend: function() {
            ShowModalMessageLoading();
        },
        error: function() {
            CloseModalMessage();
        },
        success: function(result) {
            CloseModalMessage();
            $("#jQdialog-content")[0].innerHTML = result;
            var buttons = {};
            buttons[EBMECText.Cancel] =
                function() {
                    $(this).dialog('close');
                }
            ShowModalDialog('auto', dialogTitle, buttons);
        }
    });
}

//***debug start
//Date.prototype.Format = function(fmt) {
//    var o = {
//        "M+": this.getMonth() + 1,                 //月份 
//        "d+": this.getDate(),                    //日 
//        "h+": this.getHours(),                   //小時 
//        "m+": this.getMinutes(),                 //分 
//        "s+": this.getSeconds(),                 //秒 
//        "S": this.getMilliseconds()             //毫秒 
//    };
//    if (/(y+)/.test(fmt))
//        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
//    for (var k in o)
//        if (new RegExp("(" + k + ")").test(fmt))
//        fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
//    return fmt;
//}

//var warpper = $("#LOG");

//function LOG(data) {
//  $("<div>" + data + "</div>").appendTo(warpper);
//}

//function LOGTime(data) {
//    $("<div>" + data + ":" + (new Date()).Format("hh:mm:ss S") + "</div>").appendTo(warpper);
//}
//***debug end