
var addContactDiatogButton = document.getElementById("saveContact");
var totalCountContainer = document.getElementById("totalCount");
var favoriteCountContainer = document.getElementById("favoriteCount");
var emergencyCountContainer = document.getElementById("emergencyCount");
var contactCountContainer = document.getElementById("contactCount");
var searchInput = document.getElementById("searchInput");
var contactList = document.getElementById("contactList");
var emptyState = document.getElementById("emptyState");
var favoriteList = document.getElementById("favoriteList");
var emergencyList = document.getElementById("emergencyList");
var contactModal = document.getElementById("exampleModal");
var modalTitle = document.getElementById("modalTitle");
var closeModal = document.getElementById("closeModal");
var cancelContact = document.getElementById("cancelContact");
var createContactButton = document.getElementById("createContactButton");
var updateContactButton = document.getElementById("updateContactButton");

var contactForm = document.getElementById("contactForm");
var photoInput = document.getElementById("photoInput");
var photoPreview = document.getElementById("photoPreview");
var contactNameInput = document.getElementById("fullName");
var contactPhoneInput = document.getElementById("phone");
var contactEmailInput = document.getElementById("email");
var contactAddressInput = document.getElementById("address");
var contactGroupInput = document.getElementById("group");
var contactNotesInput = document.getElementById("notes");
var contactFavoriteInput = document.getElementById("favorite");
var contactEmergencyInput = document.getElementById("emergency");

console.log(contactFavoriteInput.checked);
console.log(contactEmergencyInput.checked);

var contacts = JSON.parse(localStorage.getItem("contacts")) || [];

var idToUpdate = null;

function closeModalFunction() {
    cancelContact.click();
    createContactButton.classList.remove("d-none");
    updateContactButton.classList.add("d-none");
}

function openModal() {
    addContactDiatogButton.click();
}

function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function clearInputs() {
    contactNameInput.value = "";
    contactPhoneInput.value = "";
    contactEmailInput.value = "";
    contactAddressInput.value = "";
    contactGroupInput.value = "";
    contactNotesInput.value = "";
    contactFavoriteInput.checked = false;
    contactEmergencyInput.checked = false;
}

function getContactById(id) {
    var index = -1;

    for (var i = 0; i < contacts.length; i++) {
        if (contacts[i].id == id) {
            index = i;
            break;
        }
    }

    return index;
}
function validForm(){
   return (validateNameInput() && validatePhoneInput() && validateEmailInput())
}
function saveContact() {
    var contact = {
        id: Date.now(),
        name: contactNameInput.value,
        phone: contactPhoneInput.value,
        email: contactEmailInput.value,
        address: contactAddressInput.value,
        group: contactGroupInput.value,
        notes: contactNotesInput.value,
        isFav: contactFavoriteInput.checked,
        isEme: contactEmergencyInput.checked,
    };

if (!validForm()) {
    return;
}
if (contact.address.length != 0) {
    console.log("address True");
                    contactAddressInput.classList.remove("is-invalid")

} else {
    return;
}
if (contact.group.length != 0) {
    console.log("Group True");
                contactGroupInput.classList.remove("is-invalid")

} else {
    return;
}

    contacts.push(contact);

    clearInputs();
    closeModalFunction();
    saveContacts();
    displaycontacts();

    Swal.fire({
        title: "Success",
        text: `Contact with name ${contact.name} added successfully`,
        icon: "success"
    });
}

function displaycontacts(arr = contacts) {

    var contactsHTML = ``;

    totalCountContainer.innerHTML = arr.length;

    var favoriteCount = 0;
    var emergencyCount = 0;

    for (var i = 0; i < arr.length; i++) {

        if (arr[i].isFav) {
            favoriteCount++;
        }

        if (arr[i].isEme) {
            emergencyCount++;
        }
    }

    favoriteCountContainer.innerHTML = favoriteCount;
    emergencyCountContainer.innerHTML = emergencyCount;

    if (arr.length == 0) {
        emptyState.classList.remove("d-none");
    } else {
        emptyState.classList.add("d-none");
    }

    for (let i = 0; i < arr.length; i++) {

        contactsHTML += `

    <div class="col-12 col-md-6 col-lg-4">
      <div class="card border rounded-4 shadow-sm h-100">
        <div class="p-3">

          <!-- Contact Image and Name -->
          <div class="d-flex align-items-center gap-3 mb-3">

            <div class="position-relative flex-shrink-0">
             <div class="rounded-3 d-flex align-items-center justify-content-center fw-bold text-white"
     style="width: 55px; height: 55px; background-color: #9333ea;">
    ${arr[i].name.split(" ").map(word => word[0]).join("").toUpperCase()}
</div>

              <!-- Favorite Badge -->
              ${arr[i].isFav == true ? `
                <span class="position-absolute top-0 start-100 translate-middle badge rounded-circle d-flex align-items-center justify-content-center"
                  style="width: 23px; height: 23px; background-color: #ffb900; border: 2px solid white;">
                  <i class="fa-solid fa-star text-white" style="font-size: 8px;"></i>
                </span>`
                : ""
              }

              <!-- Emergency Badge -->
              ${arr[i].isEme == true ? `
                <span class="position-absolute start-100 translate-middle badge rounded-circle d-flex align-items-center justify-content-center"
                  style="width: 23px; height: 23px; background-color: #ff1744; border: 2px solid white;">
                  <i class="fa-solid fa-heart-pulse text-white" style="font-size: 8px;"></i>
                </span>`
                : ""
              }
            </div>

            <div class="flex-grow-1">
              <h6 class="fw-bold mb-2" style="font-size: 15px;">
                ${arr[i].name}
              </h6>

              <div class="d-flex align-items-center gap-2">
                <span class="rounded-2 d-flex align-items-center justify-content-center"
                  style="width: 26px; height: 26px; background-color: #dbeafe;">
                  <i class="fa-solid fa-phone" style="color: #2563eb; font-size: 12px;"></i>
                </span>

                <span class="text-secondary" style="font-size: 14px;">
                  ${arr[i].phone}
                </span>
              </div>
            </div>
          </div>

          <!-- Email -->
          <div class="d-flex align-items-center gap-2 mb-2">
            <span class="rounded-3 d-flex align-items-center justify-content-center"
              style="width: 30px; height: 30px; background-color: #f3e8ff;">
              <i class="fa-solid fa-envelope" style="color: #9333ea; font-size: 13px;"></i>
            </span>
            <span class="text-secondary" style="font-size: 14px;">
              ${arr[i].email}
            </span>
          </div>

          <!-- Address -->
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="rounded-3 d-flex align-items-center justify-content-center"
              style="width: 30px; height: 30px; background-color: #d1fae5;">
              <i class="fa-solid fa-location-dot" style="color: #059669; font-size: 13px;"></i>
            </span>
            <span class="text-secondary" style="font-size: 14px;">
              ${arr[i].address}
            </span>
          </div>

          <!-- Group and Emergency Labels -->
          <div class="d-flex align-items-center gap-2 flex-wrap">
            <span class="badge fw-normal rounded-2"
              style="background-color: #dbeafe; color: #155dfc; padding: 6px 9px;">
              ${arr[i].group}
            </span>

            ${arr[i].isEme == true ? `
              <span class="position-absolute start-100 translate-middle badge rounded-circle d-flex align-items-center justify-content-center"
                style="width: 23px; height: 23px; background-color: #ff1744; border: 2px solid white;">
                <i class="fa-solid fa-heart-pulse text-white" style="font-size: 8px;"></i>
              </span>`
                : ""
            }
          </div>

        </div>

        <!-- Card Footer / Actions -->
        <div class="d-flex align-items-center justify-content-between border-top px-3 py-2"
          style="background-color: #f9fafb;">

          <div class="d-flex gap-2">
            <button type="button" class="btn rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; background-color: #ecfdf5; color: #059669;">
              <i class="fa-solid fa-phone"></i>
            </button>

            <button type="button" class="btn rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; background-color: #f5f3ff; color: #9333ea;">
              <i class="fa-solid fa-envelope"></i>
            </button>
          </div>

          <div class="d-flex gap-2">
            <button onclick="toggleFav(${arr[i].id})" type="button" class="btn rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; background-color: #fffbeb; color: #fbbf24;">
              <i class="fa-solid fa-star"></i>
            </button>

            <button onclick="toggleEme(${arr[i].id})" type="button" class="btn rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; background-color: #fff1f2; color: #f43f5e;">
              <i class="fa-solid fa-heart-pulse"></i>
            </button>

            <button onclick="openEditDialog(${arr[i].id})" type="button" class="btn btn-light rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; color: #6b7280;">
              <i class="fa-solid fa-pen"></i>
            </button>

            <button onclick="delateContact(${arr[i].id})" type="button" class="btn btn-light rounded-3 d-flex align-items-center justify-content-center"
              style="width: 39px; height: 39px; color: #6b7280;">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>

        </div>
      </div>
    </div>
    `;
    }

    emptyState.classList.toggle("d-none", arr.length > 0);
    contactList.innerHTML = contactsHTML;
}

function validateNameInput() {
    if (/^[A-Za-z ]{3,}$/gm.test(contactNameInput.value)) {
        console.log("True");
        contactNameInput.classList.remove("is-invalid");
        return true;
    } else {
        contactNameInput.classList.add("is-invalid");
        return false;
    }
}

function validatePhoneInput() {
    if (/^01[0125][0-9]{8}$/gm.test(contactPhoneInput.value)) {
        console.log("Phone True");
        contactPhoneInput.classList.remove("is-invalid");
        return true;
    } else {
        contactPhoneInput.classList.add("is-invalid");
        return false;
    }
}

function validateEmailInput() {
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(contactEmailInput.value)) {
        console.log("Email True");
        contactEmailInput.classList.remove("is-invalid");
        return true;
    } else {
        contactEmailInput.classList.add("is-invalid");
        return false;
    }
}

// toggle fav
function toggleFav(id) {
    var index = getContactById(id);

    if (index !== -1) {
        contacts[index].isFav = !contacts[index].isFav;
        saveContacts();
        displaycontacts();
    }
}

// toggle Eme
function toggleEme(id) {
    var index = getContactById(id);

    if (index !== -1) {
        contacts[index].isEme = !contacts[index].isEme;
        saveContacts();
        displaycontacts();
    }
}

function delateContact(id) {
    var index = getContactById(id);

    if (index !== -1) {
        contacts.splice(index, 1);
        saveContacts();
        displaycontacts();
          
    Swal.fire({
        title: "Success",
        text: `Contact  delated added successfully`,
        icon: "success"
    });

    }
}

displaycontacts();

function openEditDialog(id) {

    idToUpdate = id;

    var contact = contacts[getContactById(id)];

    contactNameInput.value = contact.name;
    contactPhoneInput.value = contact.phone;
    contactEmailInput.value = contact.email;
    contactAddressInput.value = contact.address;
    contactGroupInput.value = contact.group;
    contactNotesInput.value = contact.notes;
    contactFavoriteInput.checked = contact.isFav;
    contactEmergencyInput.checked = contact.isEme;

    createContactButton.classList.add("d-none");
    updateContactButton.classList.remove("d-none");

    openModal();
}

function updateContact() {

    console.log(idToUpdate);

    var index = getContactById(idToUpdate);

    if (index !== -1) {

        contacts[index] = {
            id: contacts[index].id,
            name: contactNameInput.value,
            phone: contactPhoneInput.value,
            email: contactEmailInput.value,
            address: contactAddressInput.value,
            group: contactGroupInput.value,
            notes: contactNotesInput.value,
            isFav: contactFavoriteInput.checked,
            isEme: contactEmergencyInput.checked,
        };

        clearInputs();
        closeModalFunction();
        saveContacts();
        displaycontacts();
        
    }
}

function search() {

    var data = searchInput.value;

    console.log(data);

    var result = [];

    for (var i = 0; i < contacts.length; i++) {

        if (
            contacts[i].name.toLowerCase().includes(data.toLowerCase()) ||
            contacts[i].email.toLowerCase().includes(data.toLowerCase()) ||
            contacts[i].phone.includes(data)
        ) {
            result.push(contacts[i]);
        }
    }

    console.log(result);

    displaycontacts(result);
}

searchInput.addEventListener("input", search);





