import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCS2Ila38RxKUfd1JWScNSODdK9uHVLFnU",
  authDomain: "hey-jarvis-4411a.firebaseapp.com",
  databaseURL: "https://hey-jarvis-4411a-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hey-jarvis-4411a",
  storageBucket: "hey-jarvis-4411a.firebasestorage.app",
  messagingSenderId: "441579141831",
  appId: "1:441579141831:web:b9c8952d159ced1a479ce2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function saveData() {
  console.log("Save button clicked");

  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let address = document.getElementById("address").value.trim();

  console.log(name, age, mobile, address);

  // Validate inputs
  if (!name || !age || !mobile || !address) {
    alert("Please fill in all fields");
    return;
  }

  const studentRef = ref(db, "Students");

  try {
    const result = await push(studentRef, {
      name,
      age,
      mobile,
      address
    });

    console.log("Data saved with ID:", result.key);

    alert("Saved Successfully");

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("address").value = "";

  } catch (error) {
    console.error("Error saving data:", error);
    alert("Error: " + error.message);
  }
}

// Show Data
function loadData() {
  console.log("Load button clicked");

  const studentRef = ref(db, "Students");

  onValue(studentRef, (snapshot) => {
    let output = "";

    if (!snapshot.exists()) {
      output = "<div class='empty-message'><h3>No Data Found</h3></div>";
    } else {
      snapshot.forEach((child) => {
        const data = child.val();
        const id = child.key;

        output += `
          <div style="border:1px solid #ccc; padding:10px; margin:10px 0; border-radius:5px; background:#f9f9f9;">
            <b>ID:</b> ${id}<br>
            <b>Name:</b> ${data.name}<br>
            <b>Age:</b> ${data.age}<br>
            <b>Mobile:</b> ${data.mobile}<br>
            <b>Address:</b> ${data.address}
          </div>
        `;
      });
    }

    document.getElementById("output").innerHTML = output;
  });
}

// Add event listeners
document.getElementById("saveBtn").addEventListener("click", saveData);
document.getElementById("showBtn").addEventListener("click", loadData);
