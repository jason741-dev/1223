// 顯示或隱藏介紹文字
function showIntro(button) {
    var info = document.getElementById(button.getAttribute("aria-controls"));

    if (info.classList.contains("hide")) {
        info.classList.remove("hide");
        button.innerHTML = "隱藏介紹";
        button.setAttribute("aria-expanded", "true");
    } else {
        info.classList.add("hide");
        button.innerHTML = "顯示介紹";
        button.setAttribute("aria-expanded", "false");
    }
}

// LED 開關
function turnOn() {
    document.getElementById("led").classList.add("on");
    document.getElementById("led-status").innerHTML = "LED 目前亮起";
}

function turnOff() {
    document.getElementById("led").classList.remove("on");
    document.getElementById("led-status").innerHTML = "LED 目前熄滅";
}

// 歐姆定律 I = V / R
function calculate() {
    var voltage = document.getElementById("voltage").value;
    var resistance = document.getElementById("resistance").value;

    if (voltage === "" || resistance === "" || Number(resistance) <= 0) {
        document.getElementById("result").innerHTML = "請輸入電壓及大於 0 的電阻值。";
    } else {
        var current = Number(voltage) / Number(resistance);
        document.getElementById("result").innerHTML =
            "電流 = " + Number((current * 1000).toPrecision(6)) + " mA";
    }
}

// 延用之前 Apple 練習的 jQuery 寫法
if (window.jQuery) {
    $(document).ready(function() {
        $("#intro-button, .detail-button").click(function() {
            showIntro(this);
        });
        $("#led-on").click(turnOn);
        $("#led-off").click(turnOff);
        $("#calculate").click(calculate);
    });
} else {
    // 無網路、jQuery 載入失敗時，改用原生 JavaScript
    var buttons = document.querySelectorAll("#intro-button, .detail-button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].onclick = function() { showIntro(this); };
    }
    if (document.getElementById("led-on")) {
        document.getElementById("led-on").onclick = turnOn;
        document.getElementById("led-off").onclick = turnOff;
        document.getElementById("calculate").onclick = calculate;
    }
}
