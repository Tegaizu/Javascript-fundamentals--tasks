function delay(callback, delayTime) {
  delayTime = 2000
  return  setTimeout(callback, delayTime)
 }
 function sayHi() {
   console.log("Hi, there!");
 }
 delay(sayHi, 2000); // Should log "Hi, there!" after a 2-second delay.
