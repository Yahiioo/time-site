function c(){
    h=new Date().getHours()
    min=new Date().getMinutes()
    if(h>12){
        newh=h-12
        timer="PM"
    }
    else{
        newh=h
        timer="AM"
    }
    time=String(newh)+":"+String(min)+" "+timer
    document.getElementById("re").innerHTML=time
}