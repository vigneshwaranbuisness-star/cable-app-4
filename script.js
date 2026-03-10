// Select elements
const loginForm = document.getElementById('adminLoginForm');
const showPasswordToggle = document.getElementById('showPassword');
const passwordInput = document.getElementById('password');

// --- Login Page Logic ---
if (loginForm && passwordInput && showPasswordToggle) {
    showPasswordToggle.addEventListener('change', () => {
        passwordInput.type = showPasswordToggle.checked ? 'text' : 'password';
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
            showToast('Please fill in both fields.', 'error');
            return;
        }

        const loginButton = loginForm.querySelector('.login-btn');
        loginButton.innerHTML = '<span>AUTHENTICATING...</span>';
        loginButton.classList.add('loading');
        loginButton.disabled = true;

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
}

// --- Helper: Show Premium Toast Notification ---
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);
    lucide.createIcons();

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// --- Change Password Logic ---
function validatePasswordForm(username, current, newPass, confirm) {
    if (!username || !current || !newPass || !confirm) {
        showToast('All fields are required.', 'error');
        return false;
    }

    // Password Complexity: 8+ chars, 1 number, 1 special character
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    if (!passwordRegex.test(newPass)) {
        showToast('Password must be 8+ chars with a number and special char.', 'error');
        return false;
    }

    if (newPass !== confirm) {
        showToast('New passwords do not match.', 'error');
        return false;
    }

    return true;
}

function verifyAndUpdatePassword(formData) {
    return new Promise((resolve, reject) => {
        console.log('Verifying current password for:', formData.username);

        // Simulate backend verification delay
        setTimeout(() => {
            // Mock check: in a real app, this would be an API call
            if (formData.current === 'admin123') { // Mock current password for demo
                resolve(true);
            } else {
                reject('Incorrect current password.');
            }
        }, 1500);
    });
}

// Handle Form Submission
async function handleChangePassword(e) {
    e.preventDefault();
    const form = e.target;
    const username = document.getElementById('adminUsername').value.trim();
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;

    if (!validatePasswordForm(username, current, newPass, confirm)) return;

    const changeBtn = form.querySelector('.btn-change');
    const originalText = changeBtn.textContent;
    changeBtn.textContent = 'VERIFYING...';
    changeBtn.disabled = true;

    try {
        await verifyAndUpdatePassword({ username, current, newPass });
        showToast('Password updated! Logging out for security...', 'success');

        // Session Invalidation: Force Logout
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    } catch (error) {
        showToast(error, 'error');
        changeBtn.textContent = originalText;
        changeBtn.disabled = false;
    }
}
// --- Dashboard Navigation & View Switching ---
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const dashboardView = document.getElementById('dashboardView');
    const changePasswordView = document.getElementById('changePasswordView');
    const collectPaymentView = document.getElementById('collectPaymentView');
    const addCustomerView = document.getElementById('addCustomerView');
    const customerListView = document.getElementById('customerListView');
    const editCustomerView = document.getElementById('editCustomerView');
    const removeCustomerView = document.getElementById('removeCustomerView');
    const tvReportView = document.getElementById('tvReportView');
    const bbReportView = document.getElementById('bbReportView');
    const paymentDetailsView = document.getElementById('paymentDetailsView');
    const otherView = document.getElementById('otherView');
    const logoutBtn = document.getElementById('logoutBtn');

    // --- Mock Database (Extended) ---
    const allCustomers = [
        { crf: "100", name: "AKSHAYA K.S", house: "ARONNIL", area: "MANIMALA", pin: "686544", bb: "YES", status: "ACTIVE", tv: "YES", tvStatus: "ACTIVE", mobile: "9956234512", email: "ABYJOSE377@GMAIL.COM" },
        { crf: "101", name: "ANNA ROSE K.S", house: "ANNA VILLA", area: "MANIMALA", pin: "686544", bb: "YES", status: "ACTIVE", tv: "YES", tvStatus: "ACTIVE", mobile: "9856784567", email: "AJMOVIEZONE1@GMAIL.COM" },
        { crf: "102", name: "PRIYA", house: "PRIYA BHAVAN", area: "MANIMALA", pin: "686544", bb: "YES", status: "ACTIVE", tv: "YES", tvStatus: "ACTIVE", mobile: "7890675687", email: "ABYJOSEOFFICIAL@GMAIL.COM" },
        { crf: "103", name: "RAM", house: "RAM BHAVAN", area: "MANIMALA", pin: "686544", bb: "YES", status: "SUSPENDED", tv: "YES", tvStatus: "INACTIVE", mobile: "9878656754", email: "ABYJOSE377@GMAIL.COM" },
        { crf: "104", name: "RAHUL", house: "RAHUL BHAVAN", area: "MANIMALA", pin: "686544", bb: "YES", status: "SUSPENDED", tv: "YES", tvStatus: "INACTIVE", mobile: "6786548907", email: "ABYJOSE377@GMAIL.COM" },
        { crf: "112", name: "Vikram Sharma", house: "A1-404, Green Heights", area: "Civil Lines", pin: "440001", bb: "YES", status: "ACTIVE", tv: "YES", tvStatus: "ACTIVE", mobile: "98765 43210", email: "vikram.s@email.com", cablePending: "450.00", bbPending: "899.00" }
    ];

    if (navItems.length > 0) {
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                const viewName = item.getAttribute('data-view');
                const views = [
                    dashboardView, changePasswordView, collectPaymentView,
                    addCustomerView, customerListView, editCustomerView,
                    removeCustomerView, tvReportView, bbReportView,
                    paymentDetailsView, otherView
                ];
                views.forEach(v => { if (v) v.classList.add('hidden'); });

                if (viewName === 'dashboard') dashboardView.classList.remove('hidden');
                else if (viewName === 'change-password') changePasswordView.classList.remove('hidden');
                else if (viewName === 'collect-payment') collectPaymentView.classList.remove('hidden');
                else if (viewName === 'add-customer') addCustomerView.classList.remove('hidden');
                else if (viewName === 'customer-details') {
                    customerListView.classList.remove('hidden');
                    renderCustomerTable(allCustomers);
                }
                else if (viewName === 'edit-customer') editCustomerView.classList.remove('hidden');
                else if (viewName === 'remove-customer') removeCustomerView.classList.remove('hidden');
                else if (viewName === 'tv-report') {
                    tvReportView.classList.remove('hidden');
                    renderReportTable('tvReportTableBody');
                }
                else if (viewName === 'broadband-report') {
                    bbReportView.classList.remove('hidden');
                    renderReportTable('bbReportTableBody');
                }
                else if (viewName === 'payment-details') {
                    paymentDetailsView.classList.remove('hidden');
                    renderPaymentTable(allPayments);
                }
                else {
                    if (otherView) {
                        otherView.classList.remove('hidden');
                        otherView.querySelector('h3').textContent = `${item.querySelector('span').textContent} - Under Construction`;
                    }
                }
            });
        });
    }

    function renderReportTable(tbodyId) {
        const tbody = document.getElementById(tbodyId);
        if (!tbody) return;
        tbody.innerHTML = allCustomers.slice(0, 8).map(c => `
            <tr>
                <td>${c.crf}</td>
                <td>${c.name}</td>
                <td>${c.house}</td>
                <td>${c.mobile}</td>
                <td>${c.email}</td>
                <td class="text-success">ACTIVE</td>
                <td>2023</td>
                <td class="text-success">PAID</td>
            </tr>
        `).join('');
    }

    // --- Payment History Logic ---
    const allPayments = [
        { inv: "INV-1020", crf: "100", name: "AKSHAYA K.S", date: "2023-03-05", service: "CABLE TV", amount: "450.00", method: "CASH", ref: "-" },
        { inv: "INV-1021", crf: "101", name: "ANNA ROSE K.S", date: "2023-03-08", service: "BROADBAND", amount: "899.00", method: "QR CODE", ref: "TXN998877" },
        { inv: "INV-1022", crf: "102", name: "PRIYA", date: "2023-03-10", service: "CABLE TV", amount: "450.00", method: "CASH", ref: "-" },
        { inv: "INV-1023", crf: "112", name: "Vikram Sharma", date: "2023-03-12", service: "BROADBAND", amount: "1250.00", method: "QR CODE", ref: "TXN112233" }
    ];

    function renderPaymentTable(data) {
        const tbody = document.getElementById('paymentTableBody');
        if (!tbody) return;
        tbody.innerHTML = data.map(p => `
            <tr>
                <td>${p.inv}</td>
                <td>${p.crf}</td>
                <td>${p.name}</td>
                <td>${p.date}</td>
                <td>${p.service}</td>
                <td>₹ ${p.amount}</td>
                <td>${p.method}</td>
                <td>${p.ref}</td>
            </tr>
        `).join('');
    }

    document.getElementById('payHistSearchBtn')?.addEventListener('click', () => {
        const inv = document.getElementById('payHistInv').value.toLowerCase();
        const crf = document.getElementById('payHistCrf').value.toLowerCase();
        const date = document.getElementById('payHistDate').value;

        const filtered = allPayments.filter(p =>
            p.inv.toLowerCase().includes(inv) &&
            p.crf.toLowerCase().includes(crf) &&
            (date === "" || p.date === date)
        );
        renderPaymentTable(filtered);
        showToast(`Found ${filtered.length} transactions`, 'info');
    });

    document.getElementById('payHistResetBtn')?.addEventListener('click', () => {
        document.getElementById('payHistInv').value = '';
        document.getElementById('payHistCrf').value = '';
        document.getElementById('payHistDate').value = '';
        renderPaymentTable(allPayments);
    });

    // --- Customer Library Logic ---
    const libSearchBtn = document.getElementById('libSearchBtn');
    const libResetBtn = document.getElementById('libResetBtn');

    if (libSearchBtn) {
        libSearchBtn.addEventListener('click', () => {
            const crf = document.getElementById('libCrf')?.value.toLowerCase() || '';
            const name = document.getElementById('libName')?.value.toLowerCase() || '';
            const mobile = document.getElementById('libMobile')?.value.toLowerCase() || '';

            const filtered = allCustomers.filter(c =>
                c.crf.toLowerCase().includes(crf) &&
                c.name.toLowerCase().includes(name) &&
                c.mobile.toLowerCase().includes(mobile)
            );
            renderCustomerTable(filtered);
            showToast(`Found ${filtered.length} customers`, 'info');
        });
    }

    if (libResetBtn) {
        libResetBtn.addEventListener('click', () => {
            const crfField = document.getElementById('libCrf');
            const nameField = document.getElementById('libName');
            const mobileField = document.getElementById('libMobile');
            if (crfField) crfField.value = '';
            if (nameField) nameField.value = '';
            if (mobileField) mobileField.value = '';
            renderCustomerTable(allCustomers);
        });
    }

    function renderCustomerTable(data) {
        const tbody = document.getElementById('customerTableBody');
        if (!tbody) return;
        tbody.innerHTML = data.map(c => `
            <tr>
                <td>${c.crf}</td>
                <td>${c.name}</td>
                <td>${c.house}</td>
                <td>${c.area}</td>
                <td>${c.pin}</td>
                <td>${c.bb}</td>
                <td class="${c.status === 'ACTIVE' ? 'text-success' : 'text-warning'}">${c.status}</td>
                <td>${c.tv}</td>
                <td class="${c.tvStatus === 'ACTIVE' ? 'text-success' : 'text-error'}">${c.tvStatus}</td>
                <td>${c.mobile}</td>
                <td>${c.email}</td>
            </tr>
        `).join('');
    }

    // --- Edit Customer Logic ---
    const editFields = editCustomerView?.querySelectorAll('input, select');
    // Lock by default
    editFields?.forEach(f => f.disabled = true);

    document.getElementById('editLookupBtn')?.addEventListener('click', () => {
        const crf = document.getElementById('editCrfInput').value.trim();
        const cust = allCustomers.find(c => c.crf === crf);
        if (cust) {
            document.getElementById('editCustName').value = cust.name;
            document.getElementById('editCustHouse').value = cust.house;
            document.getElementById('editCustArea').value = cust.area;
            document.getElementById('editCustMobile').value = cust.mobile;
            document.getElementById('editCustEmail').value = cust.email;
            showToast('Customer data loaded. Click EDIT DETAILS to modify.', 'success');
        } else {
            showToast('Customer not found', 'error');
        }
    });

    document.getElementById('enableEditBtn')?.addEventListener('click', () => {
        const isLocked = editFields[0].disabled;
        editFields.forEach(f => f.disabled = !isLocked);
        document.getElementById('enableEditBtn').innerHTML = isLocked ?
            '<i data-lucide="lock"></i> LOCK DETAILS' : '<i data-lucide="edit-3"></i> EDIT DETAILS';
        showToast(isLocked ? 'Fields unlocked for editing' : 'Fields locked', 'info');
        lucide.createIcons();
    });

    document.getElementById('saveEditBtn')?.addEventListener('click', () => {
        showToast('Saving changes...', 'info');
        setTimeout(() => {
            showToast('Customer details updated successfully!', 'success');
            editFields.forEach(f => f.disabled = true);
            document.getElementById('enableEditBtn').innerHTML = '<i data-lucide="edit-3"></i> EDIT DETAILS';
            lucide.createIcons();
        }, 1200);
    });

    // --- Remove Customer Logic ---
    document.getElementById('removeLookupBtn')?.addEventListener('click', () => {
        const crf = document.getElementById('removeCrfInput').value.trim();
        const cust = allCustomers.find(c => c.crf === crf);
        if (cust) {
            document.getElementById('remName').value = cust.name;
            document.getElementById('remArea').value = cust.area;
            document.getElementById('remMobile').value = cust.mobile;
            document.getElementById('remPending').value = "₹ 450.00"; // Placeholder for pending amount
            document.getElementById('remTvStatus').value = cust.tvStatus;
            showToast('Customer found. Verify details before deletion.', 'warning');
        } else {
            showToast('Customer not found', 'error');
        }
    });

    document.getElementById('confirmRemoveBtn')?.addEventListener('click', () => {
        if (confirm('CRITICAL: Are you sure you want to permanently delete this customer?')) {
            showToast('Deleting record from server...', 'info');
            setTimeout(() => {
                showToast('Customer record permanently removed', 'success');
                removeCustomerView.querySelectorAll('input').forEach(i => i.value = '');
            }, 1500);
        }
    });

    // --- Add Customer Logic ---
    const createCustBtn = document.getElementById('createCustBtn');
    const resetCustBtn = document.getElementById('resetCustBtn');

    if (createCustBtn) {
        createCustBtn.addEventListener('click', () => {
            const name = document.getElementById('custName').value.trim();
            if (!name) {
                showToast('Customer Name is required', 'error');
                return;
            }

            createCustBtn.textContent = 'CREATING...';
            createCustBtn.disabled = true;

            setTimeout(() => {
                showToast(`Customer "${name}" added successfully!`, 'success');
                createCustBtn.textContent = 'CREATE';
                createCustBtn.disabled = false;

                // Set next CRF
                const crf = document.getElementById('newCrfNumber');
                crf.value = parseInt(crf.value || 112) + 1;
            }, 1500);
        });
    }

    if (resetCustBtn) {
        resetCustBtn.addEventListener('click', () => {
            const inputs = addCustomerView.querySelectorAll('input, select');
            inputs.forEach(input => {
                if (input.id !== 'newCrfNumber') input.value = '';
            });
            showToast('Customer form reset', 'success');
        });
    }

    // --- Change Password Form Event ---
    const changePasswordForm = document.getElementById('changePasswordForm');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', handleChangePassword);

        // CLEAR button functionality
        changePasswordForm.addEventListener('reset', () => {
            setTimeout(() => {
                document.getElementById('adminUsername').focus();
                showToast('Form cleared', 'success');
            }, 10);
        });
    }

    // --- Collect Payment Logic ---
    const searchBtn = document.getElementById('customerSearchBtn');
    const searchInput = document.getElementById('crfSearchInput');
    const qrContainer = document.getElementById('qrArea');
    const payMethodRadios = document.querySelectorAll('input[name="payMethod"]');
    const refNoInput = document.getElementById('refNoInput');
    const payServiceSelect = document.getElementById('payService');
    const collectBtn = document.getElementById('collectBtn');
    const paymentResetBtn = document.getElementById('paymentResetBtn');

    if (searchBtn && searchInput) {
        const refRow = refNoInput ? refNoInput.parentElement : null;

        // Toggling Payment Method UI
        payMethodRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.value === 'cash') {
                    if (qrContainer) qrContainer.classList.add('hidden');
                    if (refRow) refRow.classList.add('hidden');
                    showToast('Payment Method: Cash', 'info');
                } else {
                    if (qrContainer) qrContainer.classList.remove('hidden');
                    if (refRow) refRow.classList.remove('hidden');
                    showToast('Scan QR to Pay', 'info');
                }
            });
        });

        // Dynamic Pending Amount Update
        if (payServiceSelect) {
            payServiceSelect.addEventListener('change', () => {
                if (!currentCustomerData) return;
                const amount = payServiceSelect.value === 'CABLE TV' ? currentCustomerData.cablePending : currentCustomerData.bbPending;
                const pendingField = document.getElementById('pendingAmount');
                const payingField = document.getElementById('payingAmount');
                if (pendingField) pendingField.value = `₹ ${amount}`;
                if (payingField) payingField.value = amount;
            });
        }

        // Customer Search
        searchBtn.addEventListener('click', () => {
            const crf = searchInput.value.trim();
            if (!crf) {
                showToast('Please enter a CRF Number', 'error');
                return;
            }

            showToast('Searching database...', 'info');

            setTimeout(() => {
                const data = mockCustomers[crf];
                if (data) {
                    currentCustomerData = data;
                    const fields = {
                        'detName': data.name, 'detHouse': data.house, 'detArea': data.area,
                        'detDistrict': data.district, 'detState': data.state,
                        'detMobile': data.mobile, 'detEmail': data.email
                    };
                    for (let id in fields) {
                        const el = document.getElementById(id);
                        if (el) el.value = fields[id];
                    }

                    const amount = payServiceSelect.value === 'CABLE TV' ? data.cablePending : data.bbPending;
                    const pendingField = document.getElementById('pendingAmount');
                    const payingField = document.getElementById('payingAmount');
                    if (pendingField) pendingField.value = `₹ ${amount}`;
                    if (payingField) payingField.value = amount;

                    showToast('Customer data loaded!', 'success');
                } else {
                    showToast('Customer not found with this CRF', 'error');
                    currentCustomerData = null;
                }
            }, 800);
        });

        // Payment Finalize
        if (collectBtn) {
            collectBtn.addEventListener('click', () => {
                if (!currentCustomerData) {
                    showToast('Please search for a customer first', 'error');
                    return;
                }

                const payingField = document.getElementById('payingAmount');
                const amount = payingField ? parseFloat(payingField.value) : 0;
                const selectedMethod = document.querySelector('input[name="payMethod"]:checked');
                const method = selectedMethod ? selectedMethod.value : 'cash';
                const refNo = refNoInput ? refNoInput.value.trim() : '';

                if (isNaN(amount) || amount <= 0) {
                    showToast('Please enter a valid paying amount', 'error');
                    return;
                }

                if (method === 'qr' && !refNo) {
                    showToast('Reference Number is required for QR payments', 'error');
                    return;
                }

                collectBtn.textContent = 'SECURE PROCESSING...';
                collectBtn.disabled = true;

                setTimeout(() => {
                    showToast(`Payment of ₹ ${amount} processed!`, 'success');
                    const inv = document.querySelector('.invoice-number');
                    if (inv) inv.textContent = parseInt(inv.textContent) + 1;
                    collectBtn.textContent = 'COLLECT PAYMENT';
                    collectBtn.disabled = false;
                    resetPaymentForm();
                }, 2000);
            });
        }

        if (paymentResetBtn) {
            paymentResetBtn.addEventListener('click', () => {
                resetPaymentForm();
                searchInput.value = '';
                showToast('Payment system reset', 'success');
            });
        }
    }

    function resetPaymentForm() {
        if (!collectPaymentView) return;
        const inputs = collectPaymentView.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            if (!input.classList.contains('invoice-number') && input.id !== 'crfSearchInput') {
                input.value = '';
            }
        });
        const pendingField = document.getElementById('pendingAmount');
        if (pendingField) pendingField.value = "₹ 0.00";
        currentCustomerData = null;
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'index.html';
            }
        });
    }
});
