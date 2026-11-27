const data={
  "4.5":{rating:"34A 183B C",time:"12 s",range:"4 m",weight:"7.4 kg"},
  "6":{rating:"43A 233B C",time:"15 s",range:"5 m",weight:"9.6 kg"},
  "9":{rating:"55A 233B C",time:"20 s",range:"6 m",weight:"14.1 kg"}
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