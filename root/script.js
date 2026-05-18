function saveClipboard() {

    let text =
    document.getElementById("clipboard").value;

    fetch("clipboard", {

        method: "POST",

        headers: {
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body:
        "content=" + encodeURIComponent(text)

    })

    .then(response => response.text())

    .then(data => {

        alert(data);

    });

}

function getClipboard() {

    fetch("clipboard")

    .then(response => response.text())

    .then(data => {

        document.getElementById("output")
        .innerText = data;

        navigator.clipboard.writeText(data);

        alert(
        "Copied to Device Clipboard"
        );

    });

}