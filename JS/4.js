
function fff() {
    var ttt = localStorage.getItem("curscore");
    var sss = localStorage.getItem("score");
    document.getElementById("scoree").innerText = "Your score is:" + " " + ttt;
    document.getElementById("scoret").innerText = "The highest score is:" + " " + sss;
}
