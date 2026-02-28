const form = document.getElementById('form')
const username = document.getElementById('username')
const pass = document.getElementById('password')

const sendData = ({url, data = {}, method = 'GET'}) => {
        return fetch(url, { 
        method: method,
        body: data,
        headers: {
                'Content-type': 'multypart/form-data,
        },
                }).then(response => response.json())
        }
 form.addEventListener('submit', (e) => {
        e.preventDefault()

        const data = new FormData(form)
        sendData({
                url:'https://jsonplaceholder.typicode.com/posts',
                data: data,
                method: 'POST'
        })

        .then.(data => {
                console.log(data);
        })
})


// const promise = new Promise((resolve, reject) => {
//         setTimeout(() => {
//         if (a > 10) {
//                 resolve(a)
//         } else {
//                 reject('Some error')
//         }
// }, 2000)
// })

// promise
// .then((data) => console.log(data))
// .catch((errorMess) => console.log(errorMess))
