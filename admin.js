// ADMIN SIDEBAR NAVIGATION

const menuLinks = document.querySelectorAll(".sidebar nav a");

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const menuName = this.textContent.trim();

        const heading = document.querySelector(".topbar h1");

        if (heading) {
            heading.textContent = menuName.replace(/^[^\w]+/, "");
        }

        console.log("Admin Section:", menuName);
    });
});

// REQUEST SEARCH AND FILTER

const requestSearch = document.getElementById("requestSearch");
const requestFilter = document.getElementById("requestFilter");

function filterRequests() {
    const searchValue = requestSearch.value.toLowerCase();
    const filterValue = requestFilter.value;

    document.querySelectorAll(".request-row").forEach(row => {
        const customerName = row.dataset.name.toLowerCase();
        const status = row.dataset.status;

        const matchesName = customerName.includes(searchValue);
        const matchesStatus =
            filterValue === "all" || status === filterValue;

        row.style.display =
            matchesName && matchesStatus ? "" : "none";
    });
}

requestSearch.addEventListener("input", filterRequests);
requestFilter.addEventListener("change", filterRequests);

// REQUEST DETAILS POPUP

const requestModal = document.getElementById("requestModal");
const closeModal = document.getElementById("closeModal");

function openRequestModal(details) {
    document.getElementById("modalDetails").textContent = details;
    requestModal.style.display = "flex";
}

closeModal.addEventListener("click", function() {
    requestModal.style.display = "none";
});

requestModal.addEventListener("click", function(event) {
    if (event.target === requestModal) {
        requestModal.style.display = "none";
    }
});


// DASHBOARD STATISTICS

function updateDashboardStats() {
    const rows = document.querySelectorAll(
        "#requestTableBody .request-row"
    );

    const total = rows.length;

    const newCount = document.querySelectorAll(
        '#requestTableBody .request-row[data-status="new"]'
    ).length;

    const progressCount = document.querySelectorAll(
        '#requestTableBody .request-row[data-status="pending"]'
    ).length;

    const completedCount = document.querySelectorAll(
        '#requestTableBody .request-row[data-status="completed"]'
    ).length;

    document.getElementById("totalRequests").textContent = total;
    document.getElementById("newRequests").textContent = newCount;
    document.getElementById("progressRequests").textContent = progressCount;
    document.getElementById("completedRequests").textContent = completedCount;
}

updateDashboardStats();

// REQUEST STATUS UPDATE SYSTEM

function updateRequestStatus(row, newStatus) {
    row.dataset.status = newStatus;

    const statusElement = row.querySelector(".request-status");

    if (statusElement) {
        statusElement.textContent =
            newStatus.charAt(0).toUpperCase() + newStatus.slice(1);

        statusElement.className = "request-status " + newStatus;
    }

    updateDashboardStats();
}

// REQUEST STATUS CONTROL

function createStatusControl(row) {
    const actionCell = row.querySelector("td:last-child");

    const select = document.createElement("select");
    select.className = "status-control";

    select.innerHTML = `
        <option value="new">New</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
    `;

    select.value = row.dataset.status;

    select.addEventListener("change", function() {
        updateRequestStatus(row, this.value);
    });

    actionCell.appendChild(select);
}

// APPLY STATUS CONTROLS TO REQUESTS

function initializeRequestControls() {
    const rows = document.querySelectorAll(
        "#requestTableBody .request-row"
    );

    rows.forEach(row => {
        if (!row.querySelector(".status-control")) {
            createStatusControl(row);
        }
    });

    updateDashboardStats();
}

initializeRequestControls();

// COMMAND CENTER SEARCH SYSTEM

const commandSearch = document.getElementById("commandSearch");
const commandSearchResults = document.getElementById("commandSearchResults");

if (commandSearch && commandSearchResults) {

    commandSearch.addEventListener("input", function() {

        const searchValue = this.value.trim().toLowerCase();

        commandSearchResults.innerHTML = "";

        if (searchValue === "") {
            return;
        }

        let found = 0;

        // SEARCH DASHBOARD SECTIONS

        const sections = [
            {
                name: "Dashboard",
                keywords: "dashboard overview home",
                selector: ".topbar"
            },
            {
                name: "Quick Actions",
                keywords: "quick actions customers projects requests",
                selector: ".quick-actions"
            },
            {
                name: "Business Insights",
                keywords: "business insights activity growth pending",
                selector: ".business-insights"
            },
            {
                name: "Live Activity",
                keywords: "live activity business monitor",
                selector: ".activity-panel"
            },
            {
                name: "System Health",
                keywords: "system health database website status",
                selector: ".system-health-panel"
            },
            {
                name: "Recent Requests",
                keywords: "recent requests customer inquiries",
                selector: ".requests-panel"
            }
        ];

        sections.forEach(section => {

            if (section.name.toLowerCase().includes(searchValue) ||
                section.keywords.includes(searchValue)) {

                const result = document.createElement("button");

                result.type = "button";
                result.textContent = "Open " + section.name;

                result.addEventListener("click", function() {

                    const target = document.querySelector(section.selector);

                    if (target) {
                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                    }

                });

                commandSearchResults.appendChild(result);
                found++;

            }

        });

        // SEARCH CUSTOMER REQUESTS

        document.querySelectorAll(
            "#requestTableBody .request-row"
        ).forEach(row => {

            const customerName = row.dataset.name || "";

            if (customerName.toLowerCase().includes(searchValue)) {

                const result = document.createElement("button");

                result.type = "button";
                result.textContent = "Customer: " + customerName;

                result.addEventListener("click", function() {
                    row.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                });

                commandSearchResults.appendChild(result);
                found++;

            }

        });

        if (found === 0) {
            commandSearchResults.textContent = "No results found.";
        }

    });

}



// COMMAND SEARCH KEYBOARD SHORTCUT

document.addEventListener("keydown", function(event) {

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {

        event.preventDefault();

        const searchInput = document.getElementById("commandSearch");

        if (searchInput) {
            searchInput.focus();
            searchInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    }

});

// GLOBAL QUICK ACTIONS SYSTEM

document.querySelectorAll(".global-action-btn").forEach(button => {

    button.addEventListener("click", function() {

        const action = this.dataset.action;

        if (action === "request") {
            const requestSection = document.querySelector(".requests-panel");

            if (requestSection) {
                requestSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            } else {
                alert("Request section not found.");
            }
        }

        else if (action === "customer") {
            alert("Customer Management module is coming soon.");
        }

        else if (action === "project") {
            alert("Project Management module is coming soon.");
        }

        else if (action === "settings") {
            alert("System Settings module is coming soon.");
        }

    });

});


// ADVANCED ACTIVITY HISTORY SYSTEM

const ACTIVITY_STORAGE_KEY = "adminActivityHistory";

function getAdminActivityHistory() {
    try {
        const data = JSON.parse(
            localStorage.getItem(ACTIVITY_STORAGE_KEY) || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}


// ADD ACTIVITY

function addAdminActivity(message, category = "system", type = "action") {
    const history = getAdminActivityHistory();

    history.unshift({
        id: Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        message: String(message),
        category: category,
        type: type,
        time: new Date().toISOString()
    });

    localStorage.setItem(
        ACTIVITY_STORAGE_KEY,
        JSON.stringify(history.slice(0, 200))
    );

    renderAdminActivityHistory();
}


// DISPLAY ACTIVITY HISTORY


function renderAdminActivityHistory() {
    const list = document.getElementById("activityHistoryList");
    if (!list) return;

    const search = (
        document.getElementById("activityHistorySearch")?.value || ""
    ).trim().toLowerCase();

    const category = document.getElementById("activityCategoryFilter")?.value || "all";
    const type = document.getElementById("activityTypeFilter")?.value || "all";
    const dateFilter = document.getElementById("activityDateFilter")?.value || "all";
    const startValue = document.getElementById("activityStartDate")?.value || "";
    const endValue = document.getElementById("activityEndDate")?.value || "";
    const sortOrder = document.getElementById("activitySortOrder")?.value || "newest";

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let startDate = null;
    let endDate = null;

    if (dateFilter === "today") {
        startDate = today;
        endDate = new Date(today);
        endDate.setDate(endDate.getDate() + 1);
    } else if (dateFilter === "7days") {
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 6);
    } else if (dateFilter === "30days") {
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 29);
    }

    if (startValue) {
        startDate = new Date(startValue + "T00:00:00");
    }

    if (endValue) {
        endDate = new Date(endValue + "T00:00:00");
        endDate.setDate(endDate.getDate() + 1);
    }

    let filtered = getAdminActivityHistory().filter(item => {
        const message = (item.message || "").toLowerCase();
        const itemDate = new Date(item.time);

        const matchesSearch = message.includes(search);
        const matchesCategory =
            category === "all" || (item.category || "system") === category;
        const matchesType =
            type === "all" || (item.type || "action") === type;

        const matchesStart =
            !startDate || itemDate >= startDate;
        const matchesEnd =
            !endDate || itemDate < endDate;

        return matchesSearch &&
            matchesCategory &&
            matchesType &&
            !isNaN(itemDate.getTime()) &&
            matchesStart &&
            matchesEnd;
    });

    filtered.sort((a, b) => {
        const difference = new Date(a.time) - new Date(b.time);
        return sortOrder === "oldest" ? difference : -difference;
    });

    list.innerHTML = "";

    if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "activity-empty";
        empty.textContent = "No matching activity found.";
        list.appendChild(empty);
        return;
    }

    filtered.forEach(item => {
        const log = document.createElement("div");
        log.className = "activity-log-item";
log.dataset.activityId = item.id;
log.style.cursor = "pointer";
log.title = "Click to view activity details";

        const message = document.createElement("p");
        message.textContent = item.message;

        const meta = document.createElement("div");
        meta.className = "activity-log-meta";

        const categoryLabel = document.createElement("small");
        categoryLabel.textContent = item.category || "system";

        const typeBadge = document.createElement("span");
        typeBadge.className =
            "activity-type-badge " + (item.type || "action");
        typeBadge.textContent = item.type || "action";

        const time = document.createElement("small");
        time.textContent = new Date(item.time).toLocaleString();

        meta.append(categoryLabel, typeBadge, time);
        log.append(message, meta);
        list.appendChild(log);
    });
}


// ACTIVITY DETAILS SYSTEM

const activityDetailsModal =
    document.getElementById("activityDetailsModal");

const closeActivityDetails =
    document.getElementById("closeActivityDetails");

function openActivityDetails(item) {
    const content =
        document.getElementById("activityDetailsContent");

    content.innerHTML = "";

    const details = [
        ["Activity ID", item.id],
        ["Action", item.message],
        ["Category", item.category],
        ["Activity Type", item.type],
        ["Date & Time", new Date(item.time).toLocaleString()]
    ];

    details.forEach(detail => {
        const row = document.createElement("div");
        row.className = "activity-detail-row";

        const label = document.createElement("span");
        label.textContent = detail[0];

        const value = document.createElement("span");
        value.textContent = detail[1] || "Not available";

        row.append(label, value);
        content.appendChild(row);
    });

    activityDetailsModal.style.display = "flex";
}

document.getElementById("activityHistoryList")
    ?.addEventListener("click", function(event) {
        const log = event.target.closest(".activity-log-item");
        if (!log) return;

        const item = getAdminActivityHistory().find(
            activity => activity.id === log.dataset.activityId
        );

        if (item) openActivityDetails(item);
    });

closeActivityDetails.addEventListener("click", function() {
    activityDetailsModal.style.display = "none";
});

activityDetailsModal.addEventListener("click", function(event) {
    if (event.target === activityDetailsModal) {
        activityDetailsModal.style.display = "none";
    }
});



// QUICK ACTION ACTIVITY

document.addEventListener("click", function(event) {
    const button = event.target.closest(".global-action-btn");

    if (!button) return;

    const action = button.dataset.action;

    const actionDetails = {
        request: ["New Request button clicked", "request"],
        customer: ["New Customer button clicked", "customer"],
        project: ["New Project button clicked", "project"],
        settings: ["System Settings button clicked", "system"]
    };

    if (actionDetails[action]) {
        addAdminActivity(
            actionDetails[action][0],
            actionDetails[action][1],
            "action"
        );
    }
});


// REQUEST STATUS ACTIVITY

document.addEventListener("change", function(event) {
    if (!event.target.matches(".status-control")) return;

    addAdminActivity(
        "Request status changed to " + event.target.value,
        "request",
        "success"
    );
});


// SEARCH AND FILTER EVENTS

// DATE FILTER EVENTS

document.getElementById("activityDateFilter")
    ?.addEventListener("change", renderAdminActivityHistory);

document.getElementById("activityStartDate")
    ?.addEventListener("change", renderAdminActivityHistory);

document.getElementById("activityEndDate")
    ?.addEventListener("change", renderAdminActivityHistory);

document.getElementById("activitySortOrder")
    ?.addEventListener("change", renderAdminActivityHistory);

document.getElementById("activityHistorySearch")
    ?.addEventListener("input", renderAdminActivityHistory);

document.getElementById("activityCategoryFilter")
    ?.addEventListener("change", renderAdminActivityHistory);

document.getElementById("activityTypeFilter")
    ?.addEventListener("change", renderAdminActivityHistory);


// CLEAR HISTORY

document.getElementById("clearActivityHistory")
    ?.addEventListener("click", function() {

        if (!confirm("Are you sure you want to clear Activity History?")) {
            return;
        }

        localStorage.removeItem(ACTIVITY_STORAGE_KEY);
        renderAdminActivityHistory();
    });


// EXPORT HISTORY

document.getElementById("exportActivityHistory")
    ?.addEventListener("click", function() {

        const history = getAdminActivityHistory();

        if (history.length === 0) {
            alert("No activity available to export.");
            return;
        }

        const csvRows = [
            ["Message", "Category", "Type", "Date"],
            ...history.map(item => [
                item.message,
                item.category,
                item.type,
                item.time
            ])
        ];

        const csv = csvRows.map(row =>
            row.map(value =>
                '"' + String(value ?? "").replace(/"/g, '""') + '"'
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "admin-activity-history.csv";
        link.click();

        URL.revokeObjectURL(url);
    });


// LOAD SAVED HISTORY

renderAdminActivityHistory();


