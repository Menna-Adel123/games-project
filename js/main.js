const rowBody = document.getElementById("rowBody");
const detailsRow = document.getElementById("detailsRow");
const details = document.getElementById("details");
const bigHeader = document.getElementById("bigHeader");
async function getGames() {
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=shooter`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "635ee16a1amsh03fde279baf9fa6p142f6fjsnfede32726e21",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    disPlay(result);
  } catch (error) {
    console.error(error);
  }
}
// console.log(options);
getGames();
// disPlay();

function disPlay(arr) {
  var box = "";
  for (var i = 0; i < arr.length; i++) {
    box += `
        <div class="col-md-3">
                        <div class="card border-0 " onclick="getDetails(${arr[i].id})" >
                            <img src="${arr[i].thumbnail}" class="card-img-top " alt="...">
                            <div class="card-body">
                                <h5 class="card-title">Card title${arr[i].title}</h5 >
                                <p class="card-text "> ${arr[i].short_description}Some quick example text to build on the card title and make up the bulk of the
                                    card’s content.</p>
                                <a href="#" class="btn ">Buy Now</a>
                            </div >
                        </div >

                    </div >
        `;
  }
  rowBody.innerHTML = box;
}

async function getDetails(id) {
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "635ee16a1amsh03fde279baf9fa6p142f6fjsnfede32726e21",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    displayDetails(result)
  } catch (error) {
    console.error(error);
  }
}
function displayDetails(obj) {
   toggleCards(true)
  detailsRow.innerHTML = `  <div class="col-md-4">

                    <img src="${obj.thumbnail}" class="img-fluid" alt="">
                </div>
                <div class="col-md-8">
                    <p>${obj.description}.</p>
                        <button onclick="toggleCards(false)" class="btn btn-danger">close</button>
                </div>`;
}

function toggleCards(bool){
if(bool){
       details.classList.remove('d-none')
    bigHeader.classList.add('d-none')
}
else{
       details.classList.add('d-none')
    bigHeader.classList.remove('d-none')
}
}