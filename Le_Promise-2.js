let user = { id: 1, name: 'John' }
let post = ['Post 1', 'Post 2', 'Post 3']

function fetchUserData() {
    return new Promise((resolve, reject) => {
       setTimeout(()=>{

        if(true === true ){
            resolve(user)
        }else{
            reject('Cannot find user')
        }
    }, 2000)
    })
  }
  
  function fetchUserPosts(userId, userName) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(post)
        }, 2000)
    })
  }
  
  fetchUserData()
  .then((name)=>{
    console.log('username: ', name.name)
  })
  fetchUserPosts(1, 'John').then((post) => {
    console.log('user post: ', post)
  })
  .catch(error => {
    console.log(error)
  })

