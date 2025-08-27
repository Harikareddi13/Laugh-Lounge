let showJoke = document.querySelector("#showJoke");
let joke = document.querySelector("#joke");

let url = "https://v2.jokeapi.dev/joke/Any";

joke.style.backgroundColor = "rgb(161, 7, 15)";
joke.style.color = "white";

showJoke.addEventListener("click", async()=>{
   let res = await getFoodFact();
    joke.innerHTML = res;
});

async function getFoodFact() {
  try {
    let response = await axios.get(url);
    let data = response.data;

    if (data.type === "single") {
      return data.joke; // one-liner
    } else {
      return `${data.setup} — ${data.delivery}`; // two-part joke
    }
  } catch (error) {
    return "Oops! Couldn't fetch a joke 😅";
  }
}