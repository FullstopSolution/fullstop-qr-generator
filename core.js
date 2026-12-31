function qr(text){
  if(!text.trim()||new TextEncoder().encode(text).length>512)throw Error('Enter 1–512 bytes of nonblank text.')
  const {size,data}=encodeFullstopQr(text)
  const width=size+8
  const dots=Array.from(data,(bit,i)=>bit?'M'+(i%size+4)+' '+(Math.floor(i/size)+4)+'h1v1h-1z':'').join('')
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 '+width+' '+width+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+dots+'"/></svg>'
}
