function promise_BasedFunction(arg1, arg2) { 
    return new Promise((resolve, reject) => {
        setTimeout(() => { 
    const result = arg1 + arg2; 
    if (result % 2 !== 0) { 
    resolve(result); 
    } else { 
    reject('Result is not odd!')}
    }, 1000)
    });
    }

    let check = promise_BasedFunction(4, 4)
    .then(result => {
        console.log(result)
    })
    .catch(error => {
        console.log(error)
    })
