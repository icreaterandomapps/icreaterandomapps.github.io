addEvent(window, 'load', pageLoaded);

function pageLoaded() {
    if (typeof $$SG != "undefined" && document.getElementById("FlexImage_area")) {
        $$SG.createDirectInstall("FlexImage_area", "click");
    }
}

function addEvent(obj, type, fn) {
    if (obj.attachEvent) {
        obj['e' + type + fn] = fn;
        obj[type + fn] = function() { obj['e' + type + fn](window.event); }
        obj.attachEvent('on' + type, obj[type + fn]);
    } else
        obj.addEventListener(type, fn, false);
} 