
function start() {
    debugger
    tt = document.createElement("h1")
    document.body.appendChild(tt);
    tt.style.width = "100%"
    tt.style.right = "0%"
    tt.style.top = "0%"
    tt.style.direction = "ltr"
    tt.style.textAlign = 'center';
    tt.style.position = "absolute";
    tt.style.fontFamily = "Kristen ITC";
    tt.style.fontSize = "50px";
    t1 = document.createElement("span")
    tt.appendChild(t1);
    t1.setAttribute("id", "hour");
    t2 = document.createElement("span")
    tt.appendChild(t2);
    t2.setAttribute("id", "min");
    t3 = document.createElement("span")
    tt.appendChild(t3);
    t3.setAttribute("id", "sec");
    document.getElementById("sec").innerHTML = "00";
    document.getElementById("min").innerHTML = "00:";
    document.getElementById("hour").innerHTML = "00:";
    x = setInterval(timer, 10);
}
function stop() {
    clearInterval(x);
}
var milisec = 0;
var sec = 0;
var min = 0;
var hour = 0;
var miliSecOut = 0;
var secOut = 0;
var minOut = 0;
var hourOut = 0;
function timer() {
    miliSecOut = checkTime(milisec);
    secOut = checkTime(sec);
    minOut = checkTime(min);
    hourOut = checkTime(hour);

    milisec = ++milisec;

    if (milisec === 100) {
        milisec = 0;
        sec = ++sec;
    }

    if (sec == 60) {
        min = ++min;
        sec = 0;
    }

    if (min == 60) {
        min = 0;
        hour = ++hour;

    }
    // debugger


    document.getElementById("sec").innerHTML = secOut;
    document.getElementById("min").innerHTML = minOut + ":";
    document.getElementById("hour").innerHTML = hourOut + ":";

}



function checkTime(i) {
    if (i < 10) {
        i = "0" + i;
    }
    return i;
}


let last2, ifLast = 0;
var count = 2, last = "00";
var b;
let mat = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]

    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    // [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

];
function bbb() {
    if (localStorage.getItem("score") == null) {
        localStorage.setItem("score", count - 1)
    }
    localStorage.setItem("curscore", count - 1)
    var i, j;
    //  debugger

    t = document.createElement("div")
    document.body.appendChild(t);
    t.style.width = "500px";
    t.style.top = "120px"
    t.style.height = "500px";
    t.style.position = "absolute";
    t.style.right = "32%";
    t.style.border = "black solid "
    for (i = 3; i < 13; i++) {

        for (j = 3; j < 13; j++) {
            b = document.createElement("button");
            t.appendChild(b);
            b.style.height = "50px";
            b.style.width = "50px";
            b.style.fontSize = "27px";
            b.style.backgroundColor = "rgba(221, 159, 159,0.9)";
            b.style.color = "rgba(221, 159, 159,0.9)";
            b.style.fontFamily = "Kristen ITC"
            // debugger
            b.setAttribute("id", "n" + (i - 3) + (j - 3));
            var x = String("n" + (i - 3) + (j - 3));
            //  debugger
            document.getElementById(x).addEventListener("click", changeBG);

            mat[3][3] = 1;
            if (mat[i][j] != 0)
                document.getElementById(x).innerText = mat[i][j];
            else document.getElementById(x).innerText = ".";
        }
    }

    startGame();
}
function startGame() {
    // debugger
    start();
    document.getElementById("n00").style.border = "solid 1px aqua";
    document.getElementById("n00").style.color = "aqua";
    document.getElementById("n00").style.backgroundColor = "rgb(206, 123, 123)";
    document.getElementById("n00").textContent = 1;
}
function changeBG(event) {
    //debugger
    var x = event.target.id;
    var z = parseInt(last.charAt(1)) + 3;
    var b = parseInt(last.charAt(1))

    cmp = x.substring(1);
    if (cmp == last && ifLast == 0) {

        erase(event);
        return;
    }
    if (x.charAt(1) == last.charAt(0) && Math.abs(x.charAt(2) - parseInt(last.charAt(1))) == 3)
        IsCorrect(event);
    else if (x.charAt(2) == last.charAt(1) && Math.abs(x.charAt(1) - parseInt(last.charAt(0))) == 3)
        IsCorrect(event);
    else if (Math.abs(x.charAt(1) - last.charAt(0)) == 2 && Math.abs(x.charAt(2) - last.charAt(1)) == 2)
        IsCorrect(event);
    // else alert("תא שגוי");
}
function erase(event) {
    debugger
    var a = event.target.id.charAt(1);
    var b = event.target.id.charAt(2);
    a = parseInt(a);
    b = parseInt(b);
    mat[a + 3][b + 3] = 0;
    count--;
    last = last2;
    event.target.style.backgroundColor = "rgba(221, 159, 159,0.9)";

    event.target.innerText = ".";
    event.target.style.border = "solid black 1.5px";
    event.target.style.color = "rgba(221, 159, 159,0.9)";
    ifLast = 1;
}
function IsCorrect(event) {
    //debugger

    if (last != last2)
        ifLast = 0;
    var a = event.target.id.charAt(1);
    var b = event.target.id.charAt(2);
    a = parseInt(a);
    b = parseInt(b);
    var x = mat[a + 3][b + 3];
    if (mat[a + 3][b + 3] == 0) {
        mat[a + 3][b + 3] = count;
        event.target.innerText = count;
        event.target.style.border = "solid aqua 1px";
        event.target.style.color = "aqua";
        count++;
        document.getElementById("n" + last).style.backgroundColor = "rgb(167, 159, 159)";
        last2 = last;
        last = event.target.id.substring(1);
        document.getElementById("n" + last).style.backgroundColor = "rgb(206, 123, 123)";
        IsGameOver();
    }
    // else alert("The tile you selected is invalid!");
}
function IsGameOver() {
    //debugger
    var x = last.charAt(0);
    var y = last.charAt(1);
    x = parseInt(x);
    y = parseInt(y);

    if (mat[x + 6][y + 3] == 0)//למטה
        return;
    if (mat[x + 3][y] == 0)//שמאלה
        return;
    if (mat[x + 3][y + 6] == 0)//ימינה
        return;
    if (mat[x][y + 3] == 0)//למעלה
        return;
    if (mat[x + 1][y + 1] == 0)//שמאלה למעלה
        return;
    if (mat[x + 1][y + 5] == 0)//ימינה למעלה
        return;
    if (mat[x + 5][y + 5] == 0)//ימינה למטה
        return;
    if (mat[x + 5][y + 1] == 0)//שמאלה למטה
        return;
    GameOver();
}
function GameOver() {
    debugger
    localStorage.setItem("curscore", count - 1);
    if ((count - 1) > localStorage.getItem("score")) {
        localStorage.setItem("score", count - 1);
    }
    stop();
    window.location.assign("4.html")
}

