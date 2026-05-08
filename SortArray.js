function start() {
    var userArray = new Array(5);

    // prompt the user to enter 5 integers
    for (var i = 0; i < 5; ++i) {
        userArray[i] = parseInt(prompt("Enter integer " + (i + 1) + ":"), 10);
    }

    // display integers in original order
    outputArray("Original Order:", userArray, document.getElementById("output1"));

    // sort the integers in ascending order
    userArray.sort(compareIntegers);

    // display integers in sorted order
    outputArray("Sorted Order:", userArray, document.getElementById("output2"));
}

function outputArray(heading, theArray, output) {
    var content = "<h2>" + heading + "</h2><table>" +
        "<thead><th>Index</th><th>Value</th></thead><tbody>";

    var length = theArray.length;

    for (var i = 0; i < length; ++i) {
        content += "<tr><td>" + i + "</td><td>" + theArray[i] +
            "</td></tr>";
    }

    content += "</tbody></table>";
    output.innerHTML = content;
}

function compareIntegers(value1, value2) {
    return parseInt(value1) - parseInt(value2);
}

window.addEventListener("load", start, false);
