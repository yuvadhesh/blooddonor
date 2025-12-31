let donors=JSON.parse(localStorage.getItem("donors"))||[];
const donorForm=document.getElementById("donorForm");
const donorList=document.getElementById("donorList");
const search=document.getElementById("search");
const donorName=document.getElementById("name");
donorForm.addEventListener("submit",function(e){
  e.preventDefault();
  const donor={
    name:donorName.value,
    age:age.value,
    blood:blood.value.toUpperCase(),
    mobile:mobile.value,
    address:address.value
  };
  donors.push(donor);
  localStorage.setItem("donors",JSON.stringify(donors));
  donorForm.reset();
  displayDonors(donors);
});
function displayDonors(list){
  donorList.innerHTML="";
  list.forEach(d=>{
    donorList.innerHTML+=`
      <tr>
        <td>${d.name}</td>
        <td>${d.age}</td>
        <td>${d.blood}</td>
        <td>${d.mobile}</td>
        <td>${d.address}</td>
      </tr>
    `;
  });
}
search.addEventListener("keyup", function(){
  const value=search.value.toUpperCase();
  const filtered=donors.filter(d=>d.blood.includes(value));
  displayDonors(filtered);
});
displayDonors(donors);
