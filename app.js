var player1 = prompt("Enter heads name")
var player2 = prompt("Enter tails name")

var tos = Math.random() * 2
var ch = Math.floor(tos)
if (ch == 0) {
    document.write(player1 + "heads win")
}
else {
    document.write(player2 + "tails win")
}