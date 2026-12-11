window.attachWalkMap = function(element,lat,lon,hasPoint,onPick) {
  element.style.cssText="width:100%;height:100%;background:#293246";
  const size=new ResizeObserver(()=>{
    if(!element.isConnected || !element.clientWidth || !element.clientHeight)return;
    size.disconnect();
    const map=L.map(element,{scrollWheelZoom:false}).setView([lat,lon],15);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
      maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    let dot;
    function select(point){
      if(dot)dot.setLatLng(point);else dot=L.circleMarker(point,{radius:8,color:"#fff",weight:3,fillColor:"#6654ce",fillOpacity:1}).addTo(map);
    }
    if(hasPoint)select([lat,lon]);
    map.on("click",event=>{const p=event.latlng.wrap(); select(p); onPick(p.lat,p.lng);});
    const cleanup=new MutationObserver(()=>{
      if(!element.isConnected){cleanup.disconnect();map.remove();}
    });
    cleanup.observe(document.body,{subtree:true,childList:true});
  });
  size.observe(element);
};
