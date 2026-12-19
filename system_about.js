fetch("header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    });

// Footer
fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });

function loadComponent(id, file) {

    fetch(file)
        .then(response => response.text())
        .then(data => {

            document.getElementById(id).innerHTML = data;

        });

}