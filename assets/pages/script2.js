const data={
  "4.5":{rating:"12-1, 12-5",time:"4.8kg - 5.5kg",range:"Up to 150 m³",weight:"25sec - 35sec"},
  "6":{rating:"11/1, 11/7",time:"4.8kg - 5.5kg",range:"Up to 150 m³",weight:"25sec - 35sec"},
  "9":{rating:"8/1,  8/2",time:"4.8kg - 5.5kg",range:"Up to 150 m³",weight:"25sec - 35sec"},
  "9.5":{rating:"7/1,  7/2",time:"4.8kg - 5.5kg",range:"Up to 150 m³",weight:"25sec - 35sec"},
};
let qty=1,size="9";
const $=id=>document.getElementById(id);
function update(){
  const d=data[size];
  $("rating").textContent=d.rating;$("time").textContent=d.time;
  $("range").textContent=d.range;$("weight").textContent=d.weight;
  $("stageCaption").textContent=size+" kg shown";
  $("qty").textContent=qty;
  const subject=encodeURIComponent("Quote request: "+qty+" x "+size+" kg ABC dry powder extinguisher");
  $("quote").href="mailto:sales@altaifire.com?subject="+subject;
}
document.querySelectorAll('input[name="size"]').forEach(r=>r.addEventListener("change",e=>{size=e.target.value;update();}));
$("minus").addEventListener("click",()=>{qty=Math.max(1,qty-1);update();});
$("plus").addEventListener("click",()=>{qty=Math.min(999,qty+1);update();});
update();