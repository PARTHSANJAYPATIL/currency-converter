const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdown = document.querySelectorAll(".dropdown select");
const button = document.querySelector("form button");
const fromCurr = document.querySelector(".from select ");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const ex = document.querySelector(".dropdown i");

for (let select of dropdown) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }
    select.append(newOption);
  }
  select.addEventListener("change", (event) => {
    updateFlag(event.target);

  });
}

window.addEventListener("load", () => {
  updateExchangeRate();
});
const updateFlag = (ele) => {
  let currCode = ele.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = ele.parentElement.querySelector("img");
  img.src = newSrc;
};

button.addEventListener("click", async (event) => {
  event.preventDefault();
 updateExchangeRate();
});

const updateExchangeRate = async () => {
   let amount = document.querySelector(".amount input");
  let amtValue = amount.value;

  if (amtValue === "" || amtValue < 1) {
    amount.value = "1";
  }

  let fromCurrency = fromCurr.value.toLowerCase();
  let toCurrency = toCurr.value.toLowerCase();

  const URL = `${BASE_URL}/${fromCurrency}.json`;

  let response = await fetch(URL);

  let data = await response.json();

  let rate = data[`${fromCurrency}`][`${toCurrency}`];

  let finalAmt = amtValue * rate;

  msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`;
}

ex.addEventListener("click", (event) => {
    let value = toCurr.value;
  toCurr.value = fromCurr.value;
  fromCurr.value = value;

  for(let select of dropdown){
    updateFlag(select);
  }
});
