import { seriesData } from "./Data.js";
var tableBody = document.getElementById('series');
var seriesCard = document.getElementById('series_card');
var averageSeasonsElm = document.getElementById('Seasons_Avrg');
averageSeasonsElm.innerHTML = "".concat(getAverageSeasons(seriesData));
renderSeriesTable(seriesData);
function renderSeriesTable(series) {
    console.log("Desplegando Series");
    series.forEach(function (serie) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "<td>".concat(serie.num, "</td>\n                           <td style=\"color:blue\">").concat(serie.name, "</td>\n                           <td>").concat(serie.company, "</td>\n                           <td>").concat(serie.seasons, "</td>");
        trElement.addEventListener("click", function () {
            renderSeriesCard(serie);
        });
        tableBody.appendChild(trElement);
    });
}
function getAverageSeasons(series) {
    var total = 0;
    series.forEach(function (serie) {
        total = total + serie.seasons;
    });
    return total / series.length;
}
function renderSeriesCard(serie) {
    while (seriesCard.hasChildNodes()) {
        if (seriesCard.firstChild != null) {
            seriesCard.removeChild(seriesCard.firstChild);
        }
    }
    var cardInfo = document.createElement("div");
    cardInfo.innerHTML = "<div style=\"text-align:center\">\n                        <img class=\"card-img-top\" src=\"".concat(serie.image, "\" alt=\"Card image cap\" style=\"max-width:400px;width:100%\">\n                        </div>\n                         <div class=\"card-body\">\n                         <h5 class=\"card-title\">").concat(serie.name, "</h5>\n                         <div class=\"card-text\">\n                         <p>\n                         ").concat(serie.description, "\n                         </p>\n                         <a href=\"").concat(serie.link, "\">\n                         ").concat(serie.link, "\n                         </a>\n                         </div>\n                         </div>");
    seriesCard.appendChild(cardInfo);
}
