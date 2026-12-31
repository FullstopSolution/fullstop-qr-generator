const input=document.querySelector('#value')
const out=document.querySelector('output')
const form=document.querySelector('form')
const saveLink=document.querySelector('#save')
let revision=0
function reset(){
  revision++
  out.replaceChildren()
  if(saveLink)saveLink.hidden=true
}
form.oninput=reset

form.onsubmit=async event=>{
  event.preventDefault()
  reset()
  const current=revision
  try{
    const image=new Image()
    image.alt='QR code for the entered text'
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(qr(input.value))
    out.replaceChildren(image)
    saveLink.href=image.src
    saveLink.hidden=false
  }catch(error){out.textContent=error.message}
}
