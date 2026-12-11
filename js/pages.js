// To load HTML using AJAX
async function loadHTML(elementID, file) {

    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error("Unable to load " + file);
        }

        const html = await response.text(); 
        document.querySelector(`#${elementID}`).innerHTML = html;

        if (elementID === "footer") {
            let d = new Date();
            document.getElementById("currentYear").innerHTML =
                `&copy;${d.getFullYear()} Bruna Beck`;
            document.getElementById("lastModified").textContent =
                `Last Modified: ${document.lastModified}`;
        }

    } catch (error) {
        console.error("AJAX loading error:", error);
    }
}

// To Load header and footer 
async function initializePage() {

    const isPagesFolder = window.location.pathname.includes("/pages/");
    const folderPath = isPagesFolder ? "../ajax/" : "ajax/";

    await loadHTML("header", folderPath + "header.html");
    await loadHTML("footer", folderPath + "footer.html");
}

initializePage();