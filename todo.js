function updateTodoProgress(val) {
    document.getElementById("toDoProgress").style.background = `conic-gradient(
        #40a540 0% ${val}%,
        #f5f5f5 ${val}% 100%
    )`
    document.getElementById("toDoProgress").textContent = `${val}%`
    document.querySelector("label").title = `${val}%`
}

document.getElementById("toDoRange").addEventListener("input", function() {
  value = this.value;
  updateTodoProgress(value);
});


function updateConsistencyProgress(val) {
    document.getElementById("consistencyProgress").style.background = `conic-gradient(
        #40a540 0% ${val}%,
        #f5f5f5 ${val}% 100%
    )`
    document.getElementById("consistencyProgress").textContent = `${val}%`
}

document.getElementById("consistencyRange").addEventListener("input", function() {
  value = parseInt(this.value);
  updateConsistencyProgress(value);
});
const profileName = document.getElementById("profileName");
const profileOccupation = document.getElementById("profileOccupation");
const submitProfileInfo = document.getElementById("submitProfileInfo");
const afterProfileInput = document.getElementById("afterProfileInput");
const profileInputError = document.getElementById("profileInputError");
afterProfileInput.style.display = "none"
submitProfileInfo.onclick = () => {
  if (profileName.value === "" && profileOccupation.value === ""){
    profileInputError.innerHTML = "please input your Full Name and your Occupation"
  }else{
    profileName.value = profileName.value.trim()
    profileOccupation.value = profileOccupation.value.trim()

    if (!profileName.value.includes(" ")) {
      profileInputError.innerHTML = "please input your 'Full' Name"

    }else{
      localStorage.setItem("profileName", profileName.value)
      localStorage.setItem("profileOccupation", profileOccupation.value)

      setTimeout(() => {
          window.alert(`welcome to this great website ${localStorage.getItem("profileName")}, do you know that as a ${localStorage.getItem("profileOccupation")},
          you are oppurtuned to create and track your agenda for the day called "ToDo", 
          you can set the Time Range that you want to use to complete your task and this website will monitor it and set a count down for you, 
          you cant set the importance of your ToDo and it will reflect in your status bar the background of the toDo will be different when it is set to very important
          feel free ${localStorage.getItem("profileName")}, and explore all the possibilities of this ToDo website`)
          afterProfileInput.style.display = "block"
          document.getElementById("profileInput").style.display = "none"
        }, 1000)
        const profileInfoName = document.getElementById("profileInfoName")
        const profileInfoOccupation = document.getElementById("profileInfoOccupation")
        
        profileInfoName.innerHTML = localStorage.getItem("profileName")
        profileInfoOccupation.innerHTML = localStorage.getItem("profileOccupation")
    }
  }
}
if (localStorage.getItem("profileName") === null){
  afterProfileInput.style.display = "none"
  document.getElementById("profileInput").style.display = "block"
}else{
  afterProfileInput.style.display = "block"
  document.getElementById("profileInput").style.display = "none"
}
const profileInfoName = document.getElementById("profileInfoName")
const profileInfoOccupation = document.getElementById("profileInfoOccupation")

profileInfoName.innerHTML = localStorage.getItem("profileName")
profileInfoOccupation.innerHTML = localStorage.getItem("profileOccupation")

const toDoTopicInp = document.getElementById("toDoTopicInp")
const toDoDescriptionInp = document.getElementById("toDoDescriptionInp")
const newToDoError = document.getElementById("newToDoError")
const createNewToDo = document.getElementById("createNewToDo")
const timeRange = document.getElementById("timeRange")
const importance = document.getElementById("importance")

toDoTopicInp.addEventListener('input', () =>{
  toDoDescriptionInp.value = toDoTopicInp.value
  toDoDescriptionInp.value += "because"
})

let numOfToDo = 0;
timeRange.addEventListener("input", () => {
  if (timeRange.checked) {
    document.getElementById("timeRangeDiv").style.opacity = "100%"
    document.getElementById("timeRangeDiv").style.cursor = "unset"
  } else {
    document.getElementById("timeRangeDiv").style.opacity = "40%"
    document.getElementById("timeRangeDiv").style.cursor = "not-allowed"
  }
});

importance.addEventListener("input", () => {
  if (importance.checked) {
    document.getElementById("importanceDiv").style.opacity = "100%"
    document.getElementById("timeRangeDiv").style.cursor = "unset"
  } else {
    document.getElementById("importanceDiv").style.opacity = "40%"
    document.getElementById("timeRangeDiv").style.cursor = "not-allowed"
  }
})
createNewToDo.onclick = () => {
  if (toDoTopicInp.value === "" || toDoTopicInp.value === "I want to") {
    newToDoError.innerHTML = "please input your ToDo topic"
  } else {
    numOfToDo++

    localStorage.setItem(`toDoTopic${numOfToDo}`, toDoTopicInp.value)
    localStorage.setItem(`toDoDescription${numOfToDo}`, toDoDescriptionInp.value)

    const startTime = document.getElementById("inputStartTime").value;
    const stopTime = document.getElementById("inputStopTime").value;
    const importanceVal = document.getElementsByName("importance").value;
    
    if (timeRange.checked) {
      localStorage.setItem(`startTime${numOfToDo}`, startTime)
      localStorage.setItem(`stopTime${numOfToDo}`, stopTime)
    } else {
      localStorage.setItem(`startTime${numOfToDo}`, null)
      localStorage.setItem(`stopTime${numOfToDo}`, null)
    }
    importance.checked ? localStorage.setItem(`importanceVal${numOfToDo}`, importanceVal) : localStorage.setItem(`importanceVal${numOfToDo}`, null)
    
  }
}

