var input = document.getElementById("inputbox");
var list = document.getElementById("mylist");
function add()
{
    if(input.value === "")
    {
        alert("write something");
    }
    else{
    var li = document.createElement("li");
    li.id="my";
    li.textContent=input.value;
    list.appendChild(li);
    const check = document.createElement("input");
    check.type="checkbox";
    check.id="tick";
    li.appendChild(check);
    let span = document.createElement("span");
    span.innerHTML="\u00d7";
    li.appendChild(span);
    }
    input.value="";
    saveData();
}
list.addEventListener('click',function(e)
{
    if(e.target.tagName==="LI")
    {
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName==="SPAN")
    {
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data",list.innerHTML)
}
function showTask(){
    list.innerHTML=localStorage.getItem("data");
}