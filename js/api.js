const form = document.getElementById("search-form")
const searchInput = document.getElementById("search-input")
const results = document.getElementById("search-results")

// the steps of rendering the results cards
// 01: re-fine the eventlistener so it take the data and envoke the 2 functions
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = searchInput.value.trim()
  const url = makeURL(query)
  const data = await fetchData(url)
  // console.log(data)
  const cardsHTML = mapdata(data.results)
  const parentElementId = "search-results"
  resetResults(parentElementId)
  renderResults(cardsHTML, parentElementId)
})

// 02: create a function that make the url
function makeURL(query) {
  const api = "********************************"
  return `https://api.themoviedb.org/3/search/movie?api_key=${api}&query=${query}`
}

// 03: create a function that fetch data and comprise to json
async function fetchData(url) {
  const response = await fetch(url)
  const data = await response.json()
  return data
}

// 04: create a function that check a value is fasle or true to check the validite of data
// here i will use high order fuction that is partily applied to every type of data
// then i will invoke it for each type and inside the event listener i will invoke the partily inovked function
// with the data and defulte data if the data is missing.
// but if it the name is missing it will be handle in other way so it will be igonred
function checkValidty(type) {
  return function(data, defaultData) {
    if (data[type]) {
      return data[type]
    } else return defaultData
  }
}

// 05: half invoke them to specifie it to the name, date, poster, description.
// for name
const checkName = checkValidty("title")
// for the poster
const checkPoster = checkValidty("poster_path")
// for the discreption
const checkDisc = checkValidty("overview")
// for the date
const checkdate = checkValidty("release_date")

// 06: create a fuction that return string of the html card
function makeHTML(name, discription, poster, date) {
  return `<section>
<img src="${poster}" alt="poster of ${name}">
<h3>${name}</h3>
<p class="discribe">${discription}</p>
<p clss="date">${date}</p>
</section>
`
}

// 07: map the date useing the validite functions and makeHTML function
function mapdata(data) {
  let bigHTML = ``
  const defaultName = "noname"
  const defaultDisc = ""
  const defaultPost = "assets/img/poster_default.png"
  const defaultDate = "Unknown"
  data.map((movie) => {
    const name = checkName(movie, defaultName)
    const discreption = checkDisc(movie, defaultDisc)
    const date = checkdate(movie, defaultDate)
    const halfposter = checkPoster(movie, defaultPost)
    // cause TMDb give only half path for poster i should make this if statment
    let poster;
    if (halfposter === "assets/img/poster_default.png") {
      poster = halfposter
    } else {
      poster = `https://image.tmdb.org/t/p/w500${halfposter}`
    }
    // if the name is missing or null then the card will not be added or renderd
    if (name === "noname") {
      return
    } else {
      const htmlCard = makeHTML(name, discreption, poster, date)
      bigHTML = bigHTML + htmlCard
    }
  })
  return bigHTML
}
// 08: create a function that take the bigstring and render it to viewer
function renderResults(HTMLstrng, parentElementId) {
  const parentElement = document.getElementById(parentElementId);
  parentElement.innerHTML = HTMLstrng
}

// 09: create a function that reset the search results
function resetResults(parentElementId) {
  const parentElement = document.getElementById(parentElementId);
  parentElement.innerHTML = ""
}
