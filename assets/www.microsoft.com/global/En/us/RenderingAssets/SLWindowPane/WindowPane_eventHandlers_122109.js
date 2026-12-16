var LeftImage;
var MiddleImage;
var RightImage;
var LeftImage_SM;
var MiddleImage_SM;
var RightImage_SM;
var tokenLeft, tokenRight, tokenMiddle;

//Copy
var Right_Title, Left_Title, Middle_Title;
var Right_SubTitle, Left_SubTitle, Middle_SubTitle;

var NextPanel = "MiddleSMPanel";
var MovePanelNext;


//Image References - MUST BE PNG OR JPG, NO GIFS
/////////////////////////////////////////////////////
//******UPDATE BELOW TO ALTER IMAGES AND COPY****////
/////////////////////////////////////////////////////
function LoadBg(sender) {
    //   sender.findName("BackgroundImage").source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/StageBackground_full.jpg';
}

function OnLoaded(sender, args) {
    //Assign vars
    LeftImage = sender.FindName("LeftImage");
    MiddleImage = sender.FindName("MiddleImage");
    RightImage = sender.FindName("RightImage");
    LeftImage_SM = sender.FindName("LeftImage_SM");
    MiddleImage_SM = sender.FindName("MiddleImage_SM");
    RightImage_SM = sender.FindName("RightImage_SM");
    //Copy
    Right_Title = sender.FindName("Right_Title");
    Right_SubTitle = sender.FindName("Right_SubTitle");
    Left_Title = sender.FindName("Left_Title");
    Left_SubTitle = sender.FindName("Left_SubTitle");
    Middle_Title = sender.FindName("Middle_Title");
    Middle_SubTitle = sender.FindName("Middle_SubTitle");

    /////////////////////////////////////////////////////
    //******UPDATE BELOW TO ALTER IMAGES AND COPY****////
    /////////////////////////////////////////////////////

    // CHARACTER STRING LIMITS!
    //
    //            *_Title.Text :  17-20 (depending on letterforms)
    //         *_SubTitle.Text :  26-28 (depending on letterforms)
    //
    // Please ensure that the Title and SubTitle are short enough to remain on a single line each.


    //LeftImage Image References
    LeftImage.source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/ZuneHD_SEP_L.jpg';
    LeftImage_SM.source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/zune_T.png';
    //Left Copy
    Left_Title.Text = "Zune HD";
    Left_SubTitle.Text = "Get yours";
    //Add EventListeners
    tokenLeft = LeftImage.addEventListener("MouseLeftButtonDown", PanelImageDown);


    //MiddleImage Image References
    MiddleImage.source = "/global/en/us/PublishingImages/SLWindowPane/IE8-SafeShopping_L.jpg";
    MiddleImage_SM.source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/IE_T.png';
    //Left Copy
    Middle_Title.Text = "Internet Explorer 8";
    Middle_SubTitle.Text = "Upgrade today";

    //RightImage Image References
    RightImage.source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/SecurityEssentials_L.jpg';
    RightImage_SM.source = 'assets/www.microsoft.com/global/En/us/PublishingImages/SLWindowPane/SecEssentials_T.png';
    //Left Copy
    Right_Title.Text = "Protect your PC";
    Right_SubTitle.Text = "Microsoft Security Essentials";
    /////////////////////////////////////////////////////
    //******UPDATE ABOVE TO ALTER IMAGES AND COPY****////
    /////////////////////////////////////////////////////


    sender.findName("background").Visibility = "Visible";
    sender.findName("FadeIn").begin();
    sender.findName("Timer").begin();

}
/////////////////////////////////////////////////////////////////////////
// ***********  DPI scaling
/////////////////////////////////////////////////////////////////////////
var slPlugin;

function onWindowPaneLoaded(sender, args) {
    slPlugin = sender.getHost();
    slPlugin.content.onResize = onResized;

    updateLayout(slPlugin.content.actualWidth, slPlugin.content.actualHeight);
}

function onResized(sender, eventArgs) {
    updateLayout(slPlugin.content.actualWidth, slPlugin.content.actualHeight);
}

function updateLayout(width, height) {

    var scalePlayerX = (slPlugin.content.actualWidth / parseFloat(slPlugin.width));
    var scalePlayerY = (slPlugin.content.actualHeight / parseFloat(slPlugin.height));

    slPlugin.content.findName('zoomTransform').scaleX = scalePlayerX;
    slPlugin.content.findName('zoomTransform').scaleY = scalePlayerY;
}
/////////////////////////////////////////////////////////////////////////
//**************  End DPI scaling
/////////////////////////////////////////////////////////////////////////


//LINKS FOR LARGE PANELS
/////////////////////////////////////////////////////////////////////////
//******TRACKING TAGS IN CASE STATEMENT BELOW****////
/////////////////////////////////////////////////////////////////////////
function PanelImageDown(sender, args) {
    switch (sender.Name) {
        case "LeftImage":
            window.location = "http://www.zune.net/zunehd";
            dcsMultiTrack("DCS.dcssip", "http://www.zune.net", "DCS.dcsuri", "/zunehd", "DCS.dcsqry", "", "WT.ti", "Link:Zune HD is here: Get yours today", "DCSext.hpcpgn", "", "DCSext.wt_linkid", "15-00-102SUS01482", "WT.dl", "1", "WT.ad", "", "WT.mc_id", "", "WT.sp", "");
            break;
        case "MiddleImage":
            window.location = "http://clk.atdmt.com/MRT/go/179284014/direct/01/";
            dcsMultiTrack("DCS.dcssip", "http://clk.atdmt.com", "DCS.dcsuri", "/MRT/go/179284014/direct/01/", "DCS.dcsqry", "", "WT.ti", "Link:Upgrade to Internet Explorer 8 today", "DCSext.hpcpgn", "", "DCSext.wt_linkid", "15-00-102SUS01633", "WT.dl", "1", "WT.ad", "", "WT.mc_id", "", "WT.sp", "");
            break;
        case "RightImage":            
            window.location = "http://www.microsoft.com/security_essentials/";
            dcsMultiTrack("DCS.dcssip", "http://www.microsoft.com", "DCS.dcsuri", "/security_essentials/", "DCS.dcsqry", "", "WT.ti", "Link:Download Microsoft Security Essentials to protect your computer", "DCSext.hpcpgn", "", "DCSext.wt_linkid", "15-00-102SXX01953", "WT.dl", "1", "WT.ad", "", "WT.mc_id", "", "WT.sp", "");
            break;
    }
}


function PanelOver(sender) {
    //Stop the automove
    sender.findName("Timer").stop();
    var pausePanel = sender.FindName("PausePanel");

    switch (sender.Name) {
        case "LeftSMPanel":
            sender.FindName("RightSMPanel").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";
            sender.FindName("LeftImage").visibility = "Visible";
            //Add Pause
            sender.FindName("LeftSmFadeIn").begin();
            pausePanel.begin();
            MovePanelNext = "MoveLeft";
            NextPanel = "MiddleSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track rollovers on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
        case "MiddleSMPanel":
            sender.FindName("LeftSMPanel").visibility = "Visible";
            sender.FindName("RightSMPanel").visibility = "Visible";
            sender.FindName("MiddleImage").visibility = "Visible";
            //Add Pause
            sender.FindName("MiddleSmFadeIn").begin();
            pausePanel.begin();
            MovePanelNext = "MoveMiddle";
            NextPanel = "RightSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track rollovers on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
        case "RightSMPanel":
            sender.FindName("LeftSMPanel").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";
            sender.FindName("RightImage").visibility = "Visible";
            //Add Pause
            sender.FindName("RightSmFadeIn").begin();
            pausePanel.begin();
            MovePanelNext = "MoveRight";
            NextPanel = "LeftSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track rollovers on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
    }

}

function PanelDown(sender) {
    //Stop the automove
    sender.findName("Timer").stop();
    sender.FindName("PausePanel").stop();

    switch (sender.Name) {
        case "LeftSMPanel":
            sender.FindName("RightSMPanel").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";
            sender.FindName("LeftImage").visibility = "Visible";
            //Add Pause
            sender.FindName("MoveLeft").begin();
            MovePanelNext = "MoveLeft";
            NextPanel = "MiddleSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track clicks on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
        case "MiddleSMPanel":
            sender.FindName("LeftSMPanel").visibility = "Visible";
            sender.FindName("RightSMPanel").visibility = "Visible";
            sender.FindName("MiddleImage").visibility = "Visible";
            //Add Pause
            sender.FindName("MoveMiddle").begin();
            MovePanelNext = "MoveMiddle";
            NextPanel = "RightSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track clicks on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
        case "RightSMPanel":
            sender.FindName("LeftSMPanel").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";
            sender.FindName("RightImage").visibility = "Visible";
            //Add Pause
            sender.FindName("MoveRight").begin();
            MovePanelNext = "MoveRight";
            NextPanel = "LeftSMPanel";
            /////////////////////////////////////////////////////////////////////////
            //******Add tracking tag here to track clicks on left small panel****////
            /////////////////////////////////////////////////////////////////////////
            break;
    }

}

function MovePanel(sender) {
    sender.FindName("PausePanel").stop();
    sender.FindName(MovePanelNext).begin();
}

function PanelMoveEnd(sender, args) {
    switch (sender.Name) {
        case "MoveLeft":
            sender.FindName("LeftSMPanel").visibility = "Collapsed";
            sender.FindName("MiddleImage").visibility = "Collapsed"; sender.FindName("LeftImage").visibility = "Visible";
            sender.FindName("RightImage").visibility = "Collapsed";

            sender.FindName("RightSMPanel").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";

            //Add EventListeners
            tokenLeft = sender.FindName("LeftImage").addEventListener("MouseLeftButtonDown", PanelImageDown);
            //Remove EventListeners
            sender.findName("MiddleImage").removeEventListener("MouseLeftButtonDown", tokenMiddle);
            sender.findName("RightImage").removeEventListener("MouseLeftButtonDown", tokenRight);
            break;
        case "MoveMiddle":
            sender.FindName("MiddleSMPanel").visibility = "Collapsed";
            sender.FindName("RightImage").visibility = "Collapsed";
            sender.FindName("LeftImage").visibility = "Collapsed"; sender.FindName("MiddleImage").visibility = "Visible";
            sender.FindName("LeftSMPanel").visibility = "Visible";
            sender.FindName("RightSMPanel").visibility = "Visible";

            //Add EventListeners
            tokenMiddle = sender.FindName("MiddleImage").addEventListener("MouseLeftButtonDown", PanelImageDown);
            //Remove EventListeners
            sender.findName("LeftImage").removeEventListener("MouseLeftButtonDown", tokenLeft);
            sender.findName("RightImage").removeEventListener("MouseLeftButtonDown", tokenRight);
            break;
        case "MoveRight":
            sender.FindName("MiddleImage").visibility = "Collapsed";
            sender.FindName("LeftImage").visibility = "Collapsed";
            sender.FindName("RightSMPanel").visibility = "Collapsed";
            sender.FindName("LeftSMPanel").visibility = "Visible"; sender.FindName("RightImage").visibility = "Visible";
            sender.FindName("MiddleSMPanel").visibility = "Visible";
            //Add EventListeners
            tokenRight = sender.FindName("RightImage").addEventListener("MouseLeftButtonDown", PanelImageDown);
            //Remove EventListeners
            sender.findName("LeftImage").removeEventListener("MouseLeftButtonDown", tokenLeft);
            sender.findName("MiddleImage").removeEventListener("MouseLeftButtonDown", tokenMiddle);
            break;
    }

}

function Next(sender, args) {
    PanelOver(sender.findName(NextPanel));
    sender.findName("Timer").begin();
}

function SmallPanelOver(sender, args) {
    var panel = sender.name.replace("SMPanel", "");
    sender.findName(panel + "SmFadeIn").begin();
}
function SmallPanelLeave(sender, args) {
    var panel = sender.name.replace("SMPanel", "");
    sender.findName(panel + "SmFadeOut").begin();
}





 


