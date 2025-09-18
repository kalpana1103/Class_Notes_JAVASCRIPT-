let contactsList = document.getElementById("contactsList")
let Contactform = document.getElementById("contactform")

//Fecth contacts

async function FetchContacts() {

    let rawdata = await fetch("https://jsonplaceholder.typicode.com/users")
    let data = await rawdata.json()

    showContacts(data)
}
let localcontacts = [];
function showContacts(Contacts) {
    contactsList.innerHTML = "";
    Contacts.forEach((Contact) => {
        let li = document.createElement("li")
        li.innerHTML = `${Contact.name}- ${Contact.phone}-${Contact.id}
          <button id="deletebtn">Delete</button>`;

        contactsList.appendChild(li)
        //delete contacts
        let deletebtn = document.getElementById('deletebtn')
        deletebtn.addEventListener("click", () => {
            li.remove()
        })
    });
}
async function Addcontact(name, phone) {
    localcontacts.push({ name: name, phone: phone,id:Date.now() })

    
    showContacts(localcontacts)

}

//Add contacts on form save

Contactform.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

      if (!name || !phone )  {
        alert("Please fill both fields");
        return;
    }

    Addcontact(name, phone);
    Contactform.reset()

})
FetchContacts()
