import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const ADMIN_UID = "X7jtjpz3PIgbpWR3rsfaXEoKUY13";
async function saveRequestStatus(requestId, newStatus) {
    try {
        await updateDoc(doc(db, "requests", requestId), {
            status: newStatus
        });

        console.log("Request status saved:", requestId, newStatus);

    } catch (error) {
        console.error("Status update failed:", error);
        alert("Status Firebase mein save nahi hua!");
        throw error;
    }
}

const tableBody = document.getElementById("requestTableBody");

onAuthStateChanged(auth, async (user) => {

    if (!user || user.uid !== ADMIN_UID) {
        return;
    }

    try {
        const requestsQuery = query(
            collection(db, "requests"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(requestsQuery);

        tableBody.innerHTML = "";

        snapshot.forEach((documentSnapshot) => {

            const request = documentSnapshot.data();

            const row = document.createElement("tr");

            row.className = "request-row";
            row.dataset.id = documentSnapshot.id;
            row.dataset.name = request.name || "";
            row.dataset.status = request.status || "new";
            const statusControl = document.createElement("select");
statusControl.className = "status-control";

statusControl.innerHTML = `
    <option value="new">New</option>
    <option value="pending">Pending</option>
    <option value="completed">Completed</option>
`;

statusControl.value = row.dataset.status;

statusControl.addEventListener("change", async function() {
    const oldStatus = row.dataset.status;
    const newStatus = this.value;

    this.disabled = true;

    try {
        await saveRequestStatus(documentSnapshot.id, newStatus);

        row.dataset.status = newStatus;
        statusLabel.textContent = newStatus;
        statusLabel.className = "request-status " + newStatus;

        updateDashboardStats();

    } catch (error) {
        this.value = oldStatus;
    } finally {
        this.disabled = false;
    }
});

            const customerCell = document.createElement("td");
            customerCell.textContent = request.name || "Unknown";

            const typeCell = document.createElement("td");
            typeCell.textContent = request.type || "Not specified";

            const budgetCell = document.createElement("td");
            budgetCell.textContent = request.budget || "Not specified";

            const statusCell = document.createElement("td");

            const statusLabel = document.createElement("span");
            statusLabel.className = "request-status " + row.dataset.status;
            statusLabel.textContent = row.dataset.status;

            statusCell.appendChild(statusLabel);

            const actionCell = document.createElement("td");
actionCell.appendChild(statusControl);
            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.textContent = "View Details";

            viewButton.addEventListener("click", () => {
                const details = [
                    "Company: " + (request.company || ""),
                    "Customer: " + (request.name || ""),
                    "Website Type: " + (request.type || ""),
                    "Description: " + (request.description || ""),
                    "Reference: " + (request.reference || ""),
                    "Budget: " + (request.budget || ""),
                    "WhatsApp: " + (request.phone || "")
                ].join("\n");

                document.getElementById("modalDetails").textContent = details;
                document.getElementById("requestModal").style.display = "flex";
            });

            actionCell.appendChild(viewButton);

            row.append(
                customerCell,
                typeCell,
                budgetCell,
                statusCell,
                actionCell
            );

            tableBody.appendChild(row);

        });

        if (typeof initializeRequestControls === "function") {
            initializeRequestControls();
        }

        if (typeof updateDashboardStats === "function") {
            updateDashboardStats();
        }

    } catch (error) {
        console.error("Firebase Requests Error:", error);
        alert("Requests load nahi hui. Console mein error check karein.");
    }

});