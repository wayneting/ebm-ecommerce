var DIALOGWARP = {
    closeButtonText: "close",
    LoadingText: 'Loading...',
    SavingText: 'Saving...',
    DeletingText: 'Deleting...',
    SearchingText: 'Searching...',
    HandlingText: 'Processing...',
    ComputingText: 'Computing...'
};

function ShowModalDialog(widthvalue, title, ButtonsConfig) {
    var resizeAB = false;
    if (widthvalue == 'auto' && IsMSIE67()) {
        widthvalue = 640;
        resizeAB = true;
    }

    $("#jQdialog-TailMessage").hide();
    $("#jQdialog").dialog("destroy");
    $("#jQdialog").attr("title", title);
    $("#jQdialog").dialog({
        resizable: false,
        width: widthvalue,
        maxWidth: 980,
        modal: true,
        draggable: true,
        closeOnEscape: false,
        resizable:resizeAB,
        open: function(event, ui) {
            $(this).siblings(".ui-dialog-titlebar-close").hide(); //隱藏關閉按鈕
        }, 
        buttons: ButtonsConfig
    });
}

function ShowModalDialogWithCustomContent(widthvalue, title, text, ButtonsConfig) {
    var resizeAB = false;
    if (widthvalue == 'auto' && IsMSIE67()) {
        widthvalue = 640;
        resizeAB = true;
    }

    $("#jQdialog-TailMessage").hide();
    $("#jQdialog").dialog("destroy");
    $("#jQdialog").attr("title", title);
    $("#jQdialog-content").html(text);
    $("#jQdialog").dialog({
        resizable: false,
        width: widthvalue,
        maxWidth: 980,
        modal: true,
        draggable: false,
        closeOnEscape: false,
        resizable: resizeAB,
        open: function(event, ui) {
            $(this).siblings(".ui-dialog-titlebar-close").hide(); //隱藏關閉按鈕
        }, 
        buttons: ButtonsConfig
    });
}

function ShowAlertTextOnDialog(context) {
    $("#jQdialog-TailMessage")
                .html(context)
                .removeClass("PROGRESS")
                .addClass("ALERT")
                .show();
}

function ShowProgressTextOnDialog(context) {
    $("#jQdialog-TailMessage")
                .html(context)
                .removeClass("ALERT")
                .addClass("PROGRESS")
                .show();
}

function CloseDialog() {
    $("#jQdialog").dialog("close");
}

function ShowModalMessageAlert(message) {
    var buttons = {};
    buttons[DIALOGWARP.closeButtonText] =
        function() {
            $(this).dialog('close');
        };
    ShowModalMessage("<div class='ALERT'>" + message + "</div>", buttons);
}

function ShowModalMessageProgress(message) {
    ShowModalMessage("<div class='PROGRESS'>" + message + "</div>");
}

function ShowModalMessageLoading() {
    ShowModalMessageProgress(DIALOGWARP.LoadingText);
}

function ShowModalMessageSaving() {
    ShowModalMessageProgress(DIALOGWARP.SavingText);
}

function ShowModalMessageDeleting() {
    ShowModalMessageProgress(DIALOGWARP.DeletingText);
}

function ShowModalMessageSearching() {
    ShowModalMessageProgress(DIALOGWARP.SearchingText);
}

function ShowModalMessageHandling() {
    ShowModalMessageProgress(DIALOGWARP.HandlingText);
}

function ShowModalMessageComputing() {
    ShowModalMessageProgress(DIALOGWARP.ComputingText);
}

function ShowModalMessageEmpty() {
    ShowModalMessage("");
}

function ShowModalMessage(message, buttonConfigs) {
    $("#jQMessage").dialog("destroy");
    $("#jQMessage").attr("title", null);
    $("#jQMessage-content").html(message);
    $("#jQMessage").dialog({
        minHeight: 0,
        minWidth: 0,
        stack: true,
        resizable: false,
        modal: true,
        draggable: false,
        closeOnEscape: false,
        open: function(event, ui) {
            $(this).siblings(".ui-dialog-titlebar").hide(); //隱藏titlebar
        },
        buttons: buttonConfigs
    });
}

function CloseModalMessage() {
    $("#jQMessage").dialog("close");
}

function ShowTempMessage(message, autoHide) {
    var warp = $("<div></div>");
    var infoIcon = $("<span class='ui-icon ui-icon-info' style='float: left; margin-right: 0.3em;' tabindex='-1' />");
    var closeX = $("<a href='#' style='margin-top:-0.5em;margin-right:-0.5em;text-decoration:none;cursor:pointer;float:right;font-weight:bold;font-size: 12px' tabindex='-1'>x</a>");
    var content = $("<div class='BOLD TEXT_CENTER' style='margin-left:16px;margin-right:8px;'></div>");
    content.html(message);
    warp.append(infoIcon).append(closeX).append(content);
    warp.appendTo(document.body);
    var dia = warp.dialog({
        show: "fade",
        hide: "fade",
        minHeight: 0,
        minWidth: 0,
        resize: "auto",
        stack: true,
        resizable: false,
        modal: false,
        draggable: false,
        closeOnEscape: true,
        open: function(event, ui) {
            $(this).siblings(".ui-dialog-titlebar").hide(); //隱藏titlebar
            $(this).parent().addClass('ui-state-highlight');
            closeX.click(function() {
                warp.dialog('close');
            });
            var intAutoHide = parseInt(autoHide);
            if (intAutoHide > 0) {
                setTimeout(function() { warp.dialog('close'); }, intAutoHide);
            }
        },
        close: function(event, ui) {
            warp.remove();
        }
    });

    //設定顯示位置
    var visibleHeight = document.documentElement.clientHeight;
    var targetpos = parseInt(visibleHeight * -0.25);
    if (!IsMobileBrowser()) {
        warp.dialog("widget").position({
            my: 'center bottom',
            at: 'center bottom',
            of: window,
            offset: '0 ' + targetpos
        });
    }
}