function performOperation(a, b, callback) {
  if(a + b > 15){
    callback(null, "You passed")
  } else{
    callback(new Error("failed"), null)
  }
 }
 
performOperation(8, 8, (error, data)=>{
  if(error){ console.log(error)}
  else{console.log(data)}
})
