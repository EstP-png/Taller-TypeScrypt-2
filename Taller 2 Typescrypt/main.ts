import { Serie } from "./Serie.js";
import { seriesData } from "./Data.js"

let tableBody: HTMLElement = document.getElementById('series')!;
let seriesCard: HTMLElement = document.getElementById('series_card')!;
const averageSeasonsElm: HTMLElement = document.getElementById('Seasons_Avrg')!;


averageSeasonsElm.innerHTML = `${getAverageSeasons(seriesData)}`;
renderSeriesTable(seriesData);

function renderSeriesTable (series: Serie[]){
console.log("Desplegando Series");
series.forEach(serie =>{
    let trElement = document.createElement("tr");
    trElement.innerHTML = `<td>${serie.num}</td>
                           <td style="color:blue">${serie.name}</td>
                           <td>${serie.company}</td>
                           <td>${serie.seasons}</td>`;
    trElement.addEventListener("click", ()=>{
        renderSeriesCard(serie);
    });
    tableBody.appendChild(trElement);
     });
}


function getAverageSeasons(series: Serie[]): number{
    let total: number =0;
    series.forEach(serie =>{
        total = total + serie.seasons;
     });
     return total/series.length;
}

function renderSeriesCard(serie: Serie){
  while (seriesCard.hasChildNodes()) {
    if (seriesCard.firstChild != null) {
      seriesCard.removeChild(seriesCard.firstChild);
    }}

    let cardInfo = document.createElement("div");
    cardInfo.innerHTML =`<div style="text-align:center">
                        <img class="card-img-top" src="${serie.image}" alt="Card image cap" style="max-width:400px;width:100%">
                        </div>
                         <div class="card-body">
                         <h5 class="card-title">${serie.name}</h5>
                         <div class="card-text">
                         <p>
                         ${serie.description}
                         </p>
                         <a href="${serie.link}">
                         ${serie.link}
                         </a>
                         </div>
                         </div>`;
    seriesCard.appendChild(cardInfo);

}