"use strict";
function round2(n){ return Math.round((n+Number.EPSILON)*100)/100; }
function calculateDiscount(input){
 const price=Number(input.price), discountPct=Number(input.discountPct||0),
  extraPct=Number(input.extraPct||0), taxPct=Number(input.taxPct||0),
  qty=Math.floor(Number(input.quantity===undefined||input.quantity===""?1:input.quantity));
 if(!isFinite(price)||price<0) return {ok:false,error:"Enter a valid price (0 or more)."};
 for(const [v,name] of [[discountPct,"Discount"],[extraPct,"Extra discount"]])
   if(!isFinite(v)||v<0||v>100) return {ok:false,error:name+" must be between 0 and 100%."};
 if(!isFinite(taxPct)||taxPct<0||taxPct>100) return {ok:false,error:"Tax / GST must be between 0 and 100%."};
 if(!isFinite(qty)||qty<1||qty>100000) return {ok:false,error:"Quantity must be at least 1."};
 const afterFirst=price*(1-discountPct/100);
 const afterExtra=afterFirst*(1-extraPct/100);
 const unitFinal=round2(afterExtra*(1+taxPct/100));
 const total=round2(unitFinal*qty);
 const originalTotal=round2(price*qty);
 const savings=round2(originalTotal-round2(afterExtra*qty)); // discount savings, before tax
 const effectivePct=price>0?round2((1-afterExtra/price)*100):0;
 return {ok:true,unitPrice:round2(price),unitAfterDiscount:round2(afterExtra),unitFinal,quantity:qty,
  originalTotal,total,savings,effectivePct,taxAmount:round2(total-afterExtra*qty)};
}
function priceBeforeDiscount(finalPrice,discountPct){
 const f=Number(finalPrice),d=Number(discountPct);
 if(!isFinite(f)||f<0||!isFinite(d)||d<0||d>=100) return {ok:false,error:"Enter a final price and a discount below 100%."};
 return {ok:true,original:round2(f/(1-d/100))};
}
function formatINR(n){ return "₹"+Number(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}); }
if(typeof module!=="undefined"&&module.exports) module.exports={calculateDiscount,priceBeforeDiscount,formatINR,round2};
