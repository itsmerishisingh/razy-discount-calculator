(function(){ const $=id=>document.getElementById(id);
 function render(){ const r=calculateDiscount({price:$("price").value,discountPct:$("discount").value,extraPct:$("extra").value,taxPct:$("tax").value,quantity:$("qty").value});
  $("error").textContent=r.ok?"":r.error; if(!r.ok){$("result").innerHTML="";return;}
  $("result").innerHTML='<p class="big">'+formatINR(r.total)+'</p><p class="hint">Final total for '+r.quantity+' item(s), tax included.</p>'+
   '<div class="stats">'+
   '<div class="stat"><b>'+formatINR(r.unitAfterDiscount)+'</b><span>Price per item after discount</span></div>'+
   '<div class="stat"><b>'+formatINR(r.unitFinal)+'</b><span>Per item with tax</span></div>'+
   '<div class="stat"><b>'+formatINR(r.savings)+'</b><span>You save (before tax)</span></div>'+
   '<div class="stat"><b>'+r.effectivePct+'%</b><span>Effective discount</span></div>'+
   '<div class="stat"><b>'+formatINR(r.originalTotal)+'</b><span>Original total</span></div>'+
   '<div class="stat"><b>'+formatINR(r.taxAmount)+'</b><span>Tax / GST amount</span></div></div>';
  try{localStorage.setItem("razy-discount",JSON.stringify({price:$("price").value,discount:$("discount").value,extra:$("extra").value,tax:$("tax").value,qty:$("qty").value}));}catch(e){}
 }
 try{const s=JSON.parse(localStorage.getItem("razy-discount")||"null"); if(s){for(const k in s) if($(k)) $(k).value=s[k];}}catch(e){}
 ["price","discount","extra","tax","qty"].forEach(id=>$(id).addEventListener("input",render));
 document.querySelectorAll("[data-off]").forEach(b=>b.addEventListener("click",()=>{$("discount").value=b.dataset.off;render();}));
 $("copy").addEventListener("click",()=>{const r=calculateDiscount({price:$("price").value,discountPct:$("discount").value,extraPct:$("extra").value,taxPct:$("tax").value,quantity:$("qty").value}); if(!r.ok)return;
  const t="Final price: "+formatINR(r.total)+" (saved "+formatINR(r.savings)+", effective "+r.effectivePct+"% off)";
  if(navigator.clipboard)navigator.clipboard.writeText(t); $("copy").textContent="Copied"; setTimeout(()=>$("copy").textContent="Copy result",1500);});
 render();
})();
