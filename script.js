function toggleSection(id){
    let box = document.getElementById(id);

    if(box.style.maxHeight){
        box.style.maxHeight = null;
    } else {
        box.style.maxHeight = box.scrollHeight + "px";
    }
}