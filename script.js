function calculate(){
const price=+priceEl.value,deposit=+depositEl.value,rent=+rentEl.value,costs=+costsEl.value,interest=+interestEl.value;
const mortgage=price-deposit;
const yearlyRent=rent*12;
const mortgageInterest=mortgage*(interest/100);
const annualProfit=yearlyRent-costs-mortgageInterest;
const roi=(annualProfit/deposit)*100;
result.innerHTML=`Annual profit: £${annualProfit.toFixed(2)}<br>ROI: ${roi.toFixed(2)}%`;
}
const priceEl=document.getElementById('price');
const depositEl=document.getElementById('deposit');
const rentEl=document.getElementById('rent');
const costsEl=document.getElementById('costs');
const interestEl=document.getElementById('interest');
const result=document.getElementById('result');
