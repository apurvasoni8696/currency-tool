const amount_tag = document.querySelector(".amount input");
const from_tag = document.querySelector("#from");
const to_tag = document.querySelector("#to");
let button = document.querySelector("button");
let data = null;
let result = document.querySelector(".msg");



button.addEventListener("click", async () =>{
    const url = "https://api.freecurrencyapi.com/v1/latest?base_currency=" + from_tag.value + "&currencies=" + to_tag.value;
    await fetchData(url);
    let price = data.data[to_tag.value];
    let amountValue = amount_tag.value;
    
    result.innerText = amountValue * price;

})


async function fetchData (url) {
    const res = await fetch(
    url,
  { headers: { apikey: "fca_live_2TXsbS3UOKIdK9zcazeFhqxtE2eJ5Qwwk230RnBV"} }
);
    data = await res.json();
}