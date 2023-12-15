function runCallbacks(callbacks) {
  callbacks.forEach(element => element())
}
function firstCallback() {
  console.log("This is my 1st callback")
}
function secondCallback() {
  console.log("This is my 2nd callback")
}

function thirdCallback() {
  console.log("This is my 3rd callback")
}
const callbackArray = [firstCallback, secondCallback, thirdCallback];
runCallbacks(callbackArray);
