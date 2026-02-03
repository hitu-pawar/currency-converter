// Country → Flag Mapping
const countryList = {
  USD: "US",
  INR: "IN",
  EUR: "EU",
  GBP: "GB",
  CAD: "CA",
  AUD: "AU",
  JPY: "JP",
  CNY: "CN",
};

// Elements
const fromCurr = document.querySelector("#from-currency");
const toCurr = document.querySelector("#to-currency");
const fromFlag = document.querySelector("#from-flag");
const toFlag = document.querySelector("#to-flag");
const msg = document.querySelector("#msg");
const amountInput = document.querySelector("#amount");
const swapBtn = document.querySelector("#swap");
const convertBtn = document.querySelector("#convert-btn");

// -------------------- POPULATE DROPDOWNS --------------------
for (let curr in countryList) {
  let opt1 = document.createElement("option");
  let opt2 = document.createElement("option");

  opt1.value = opt2.value = curr;
  opt1.text = opt2.text = curr;

  fromCurr.append(opt1);
  toCurr.append(opt2);
}

fromCurr.value = "USD";
toCurr.value = "INR";

// -------------------- UPDATE FLAG --------------------
function updateFlag(selectTag, imgTag) {
  let currCode = selectTag.value;
  let countryCode = countryList[currCode];
  imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

fromCurr.addEventListener("change", () => updateFlag(fromCurr, fromFlag));
toCurr.addEventListener("change", () => updateFlag(toCurr, toFlag));

// -------------------- MAIN LIVE CONVERSION FUNCTION --------------------
async function updateExchangeRate() {
  let amount = parseFloat(amountInput.value);

  // Error handling
  if (!amount || amount <= 0) {
    msg.style.color = "red";
    msg.textContent = "❌ Enter a valid amount!";
    return;
  }

  if (fromCurr.value === toCurr.value) {
    msg.style.color = "orange";
    msg.textContent = "⚠ Same currencies selected!";
    return;
  }

  msg.style.color = "#555";
  msg.textContent = "⏳ Fetching live rate...";

  try {
    // WORKING LIVE API
    const URL = `https://open.er-api.com/v6/latest/${fromCurr.value}`;
    const res = await fetch(URL);
    const data = await res.json();

    let rate = data.rates[toCurr.value];
    let finalAmount = (amount * rate).toFixed(2);

    msg.style.color = "green";
    msg.textContent = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.style.color = "red";
    msg.textContent = "❌ API Error! Try again later.";
  }
}

// -------------------- BUTTON CLICK --------------------
convertBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

// -------------------- SWAP FUNCTION --------------------
swapBtn.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr, fromFlag);
  updateFlag(toCurr, toFlag);

  msg.style.color = "blue";
  msg.textContent = "✔ Currencies swapped!";
});

// -------------------- FIX: Removed auto-run to prevent error on load --------------------
// ❌ window.addEventListener("load", updateExchangeRate);
