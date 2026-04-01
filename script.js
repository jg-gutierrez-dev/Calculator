function appendValue(value) {
    document.getElementById("display").value += value;
}
function clearScreen() {
    document.getElementById("display").value = "";
}
function calculateResult() {
    let screen = document.getElementById("display");

    try{
        screen.value = eval(screen.value);
    } catch {
        screen.value = "Error"
    }
}