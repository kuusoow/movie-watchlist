
const searchButton = document.getElementById('saerch-btn')
const flimsELement = document.getElementById('films')


let flimsId =[]
let flimHtml =''

searchButton.addEventListener('click',function(){
const searchInput = document.getElementById('search-input').value
    // console.log(searchInput)
fetch(`http://www.omdbapi.com/?apikey=df9dfc2d&s=${searchInput}`)
.then(res =>res.json())
.then(data => {
    data.Search.forEach(function(flim){
    return flimsId.push(flim.imdbID)
})
flimsId.forEach(function(flimId){
fetch(`http://www.omdbapi.com/?apikey=df9dfc2d&i=${flimId}`)
.then(res =>res.json())
.then(data => {
  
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
// return flimHtml
 flimsELement.innerHTML = flimHtml
 
 document.addEventListener('click',function(e){
  if(e.target.dataset.id){
// console.log(e.target.dataset.id)
// console.log(data)

if(data.imdbID  === e.target.dataset.id){
  let watchlist = JSON.parse(localStorage.getItem("flim"))||[]
  console.log(watchlist)
  watchlist.push(data)
 
localStorage.setItem('flim',JSON.stringify(watchlist))


}
   } })
})

 })
})


})




