// const userForm = document.getElementById('userForm');
// function submitForm() {
//   alert('Form submitted successfully!');
// }


document.getElementById("userForm").addEventListener("submit", function (e) {
  // close refresh page of website
  e.preventDefault();
  var fullname = document.getElementById("fullname").value;
  var gender = document.querySelector('input[name="gender"]:checked').value;
  var salary = document.getElementById("salary").value;
  var dob = document.getElementById("dob").value;
  var position = document.getElementById("position").value;
  var description = document.getElementById("description").value;
  var currency = Number(salary).toLocaleString("en-US",{
    style:"currency",
    currency:"USD",   //Write code currency 
});
  document.getElementById("result").innerHTML = `
    
        <div class="alert alert-success">
            <button onclick="closeResult()" class="btn-close" type="button" style="margin-left:360px;" data-bs-dismiss="alert" aria-label="Close"></button>
            <h3 class="text-primary">Submit result information! </h3>
            <p><strong>Fullname   :</strong>${fullname}<p/>
            <p><strong>Gender     :</strong>${gender}<p/>
            <p><strong>Salary     :</strong>${currency}<p/>
            <p><strong>DateofBirth:</strong>${dob}<p/>
            <p><strong>Position   :</strong>${position}<p/>
            <p><strong>Description:</strong>${description}<p/>
            
   
        </div>
    `;
});
function closeResult() {
  document.getElementById("result").innerHTML = "";
}