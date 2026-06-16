
document.getElementById('appointmentForm').addEventListener('submit',function(e){
e.preventDefault();
const name=document.getElementById('name').value;
document.getElementById('msg').innerText=
'Appointment booked successfully for '+name+'!';
});
