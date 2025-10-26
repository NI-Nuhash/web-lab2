function Solve(val) {
  document.getElementById('res').value += val;
}
function Clear() {
  document.getElementById('res').value = '';
}
function Back() {
  let val = document.getElementById('res').value;
  document.getElementById('res').value = val.slice(0, -1);
}
function Result() {
  let x = document.getElementById('res').value;
  try {
    let y = eval(x);
    document.getElementById('res').value = y;
  } catch (e) {
    alert('Invalid Expression');
  }
}
