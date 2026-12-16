(function () {
    "use strict";
    // ------------------------------------------------ hero carousel
    var GH = "https://github.com/icreaterandomapps";
    var slides = [
        { src: "assets/icra/hero-paperos.jpg", alt: "PaperOS: A custom x86 GUI OS built from scratch",
          main: GH + "/PaperOS", top: GH + "/XP43", btm: GH + "/Emuify" },
        { src: "assets/icra/hero-xp43.jpg", alt: "XP43: windows xp but in just 43mb!",
          main: GH + "/XP43", top: GH + "/PaperOS", btm: GH + "/cmatrix-windows" },
        { src: "assets/icra/hero-emuify.jpg", alt: "Emuify: Android emulator, based on googles REAL emulator!",
          main: GH + "/Emuify", top: GH + "/mfile", btm: GH + "/Mobility" },
        { src: "assets/icra/hero-mfile.jpg", alt: "mfile: simple file manager writen in c++",
          main: GH + "/mfile", top: GH + "/PlayMapsCube", btm: GH + "/TextReverser" }
    ];
    var img = document.getElementById("icraHeroImg");
    var map = document.getElementById("icraHeroMap");
    if (img && map) {
        var areas = map.getElementsByTagName("area");
        var idx = 0, timer = null;
        function show(i) {
            idx = (i + slides.length) % slides.length;
            var s = slides[idx];
            img.src = s.src;
            img.alt = s.alt;
            areas[1].href = s.main; areas[1].alt = s.alt;
            areas[2].href = s.top;
            areas[3].href = s.btm;
        }
        function start() { stop(); timer = setInterval(function () { show(idx + 1); }, 6500); }
        function stop() { if (timer) { clearInterval(timer); timer = null; } }
        var host = document.getElementById("sl01");
        if (host) {
            host.addEventListener("mouseenter", stop, true);
            host.addEventListener("mouseleave", start, true);
        }
        // preload
        for (var n = 0; n < slides.length; n++) { var im = new Image(); im.src = slides[n].src; }
        start();
    }
    // ------------------------------------------------ search wiring
    function doSearch(isWeb) {
        var box = document.getElementById("CspSearchComponent1_SearchTextBox");
        var q = box ? box.value.replace(/^\s+|\s+$/g, "") : "";
        if (!q) { if (box) box.focus(); return false; }
        var url = isWeb
            ? "https://www.bing.com/search?q=" + encodeURIComponent(q)
            : "https://github.com/search?q=user%3Aicreaterandomapps+" + encodeURIComponent(q) + "&type=repositories";
        window.open(url, "_blank");
        return false;
    }
    function wire() {
        var site = document.getElementById("CspSearchComponent1_SearchSiteButton");
        var web = document.getElementById("CspSearchComponent1_SearchWebButton");
        var box = document.getElementById("CspSearchComponent1_SearchTextBox");
        if (site) site.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); doSearch(false); }, true);
        if (web) web.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); doSearch(true); }, true);
        if (box) box.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); e.stopPropagation(); doSearch(false); }
        }, true);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", wire);
    } else { wire(); }
})();
