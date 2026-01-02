function handlesubmit(event) {
           event.preventDefault()   
           
           let UsrName = document.querySelector('.name').value
           let Rolnum = document.querySelector('.rolnum').value

           let ul = document.querySelector('.ul')
           let li = document.createElement('li')

           if (Rolnum >= 2000) {
                  li.innerText = `${UsrName} - ${Rolnum} : (Zaitoon Ashraf IT Park)`          
           }else{
                  li.innerText = `${UsrName} - ${Rolnum} : (Gulshan Campus)`           
           }

           ul.appendChild(li)

}