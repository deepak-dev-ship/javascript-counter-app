const increasebtn = document.getElementById("increasebtn");
const decreasebtn = document.getElementById("decreasebtn");
const resetbtn = document.getElementById("resetbtn");
const countNumber = document.getElementById("count-number");
let countLable = 0;

increasebtn.onclick = function()
{
    countLable++;
    countNumber.textContent = countLable;
}
decreasebtn.onclick = function()
{
    countLable--;
    countNumber.textContent = countLable;
}
resetbtn.onclick = function()
{
    countLable = 0;
    countNumber.textContent = countLable;
}