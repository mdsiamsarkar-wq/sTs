import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVKB7QzrZZ3l3BG_va4BrW79qjEVQ7UVU",
  authDomain: "stst-tasks.firebaseapp.com",
  projectId: "stst-tasks",
  storageBucket: "stst-tasks.firebasestorage.app",
  messagingSenderId: "988063492667",
  appId: "1:988063492667:web:a7d3ee4833b087d1d30a1e"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", async () => {
  if (taskInput.value.trim() === "") return;

  await addDoc(collection(db, "tasks"), {
    text: taskInput.value,
    done: false
  });

  taskInput.value = "";
});

onSnapshot(collection(db, "tasks"), (snapshot) => {
  taskList.innerHTML = "";

  snapshot.forEach((taskDoc) => {
    const task = taskDoc.data();
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? "done" : ""}">
        ${task.text}
      </span>
      <div>
        <button onclick="toggleTask('${taskDoc.id}', ${task.done})">✔</button>
        <button onclick="deleteTask('${taskDoc.id}')">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });
});

window.toggleTask = async (id, currentStatus) => {
  await updateDoc(doc(db, "tasks", id), {
    done: !currentStatus
  });
};

window.deleteTask = async (id) => {
  await deleteDoc(doc(db, "tasks", id));
};
