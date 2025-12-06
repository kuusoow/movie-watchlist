const savedmovie = JSON.parse(localStorage.getItem('flim'))
console.log(savedmovie)

const flimsELement = document.getElementById('films')
let flimHtml =''

window.addEventListener("DOMContentLoaded", () => {
if(Array.isArray(savedmovie)){
    savedmovie.forEach(function(data){
        flimHtml +=`
                    <div class="flim">
          <img src="${data.Poster}" class="flim-thumbnail">
          <div class="flim-info">
            <div class="title-rate">
              <h1 class="flim-title">${data.Title}</h1>
              <div>
                    <i class="fa-solid fa-star"></i>
                    <span class="flim-rate">${data.imdbRating}</span>
              </div>      
            </div>
            <div class="flim-details">
              <h4 class="flim-minutes">${data.Runtime}</h4>
              <h5 class="flim-kind">${data.Genre}</h5>
              <i class="fa-solid fa-plus" data-id="${data.imdbID}"></i>
              <button data-id="${data.imdbID}" id="btn">Watchlist</button>
            </div>
            <p class="description">${data.Plot}</p>
          </div>
         
        </div>
    `
     flimsELement.innerHTML = flimHtml
    })
}
})