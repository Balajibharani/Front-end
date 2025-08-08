var productcontainer=document.getElementById("product");
var search=document.getElementById("search");
var productlist=productcontainer.querySelectorAll("div");
search.addEventListener("keyup",function(event){
    var entervalue=event.target.value.toUpperCase();
    for(count=0;count<productlist.length;count++){
  if(productlist[count].textContent.toUpperCase().indexOf(entervalue)<0)
    {
          productlist[count].style.display="none";
  }
  else{
    productlist[count].style.display="block";
  }
    }
});

