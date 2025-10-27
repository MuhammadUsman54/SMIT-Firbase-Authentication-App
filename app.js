// 





import { 
    auth, 
    createUserWithEmailAndPassword, 
    onAuthStateChanged, 
    signInWithEmailAndPassword,
    signOut
} from "./config.js";

// ✅ Global auth state observer
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("User is signed in:", user.email);
        updateUserPanel(user); // ✅ User information update karo
        // Redirect to dashboard if on auth pages
        if (window.location.pathname.includes('signin.html') || 
            window.location.pathname.includes('signup.html')) {
            window.location.href = 'index.html';
        }
    } else {
        console.log("User is signed out");
        // Redirect to signin if on protected pages
        if (window.location.pathname.includes('index.html')) {
            window.location.href = 'signin.html';
        }
    }
});

// ✅ User panel update function
function updateUserPanel(user) {
    if (!user) return;
    
    // User basic information
    const userEmail = user.email;
    const userName = user.displayName || user.email.split('@')[0]; // Display name nahi hai toh email ka first part use karo
    const userId = user.uid;
    
    // Avatar - first letter of username
    const userAvatar = userName.charAt(0).toUpperCase();
    
    // Dates formatting
    const registrationDate = new Date(user.metadata.creationTime).toLocaleDateString();
    const lastLogin = new Date(user.metadata.lastSignInTime).toLocaleString();
    
    // Update DOM elements
    document.getElementById('userAvatar').textContent = userAvatar;
    document.getElementById('userName').textContent = userName;
    document.getElementById('userEmail').textContent = userEmail;
    document.getElementById('regDate').textContent = registrationDate;
    document.getElementById('lastLogin').textContent = lastLogin;
    document.getElementById('accountType').textContent = 'Standard User';
    document.getElementById('userId').textContent = userId;
    
    // Optional: Avatar background color based on first letter
    setAvatarColor(userAvatar);
}

// ✅ Avatar background color set karna
function setAvatarColor(letter) {
    const colors = [
        '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
        '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
    ];
    const avatarElement = document.getElementById('userAvatar');
    const colorIndex = letter.charCodeAt(0) % colors.length;
    avatarElement.style.backgroundColor = colors[colorIndex];
}

// ✅ Signup function (with auto logout after signup)
window.signup = async (event) => {
    event.preventDefault();
    
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Basic validation
    if (!email || !password) {
        Swal.fire({
            icon: 'warning',
            title: 'Missing Information',
            text: 'Please fill in all fields',
            confirmButtonText: 'OK'
        });
        return;
    }

    // Show loading state
    Swal.fire({
        title: 'Creating Account...',
        text: 'Please wait',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("User created:", user);
        
        // ✅ IMPORTANT: Sign out after signup
        await signOut(auth);
        
        // Success message
        Swal.fire({
            icon: 'success',
            title: 'Account Created!',
            text: 'Your account has been created successfully. Please sign in.',
            timer: 2000,
            showConfirmButton: false
        }).then(() => {
            window.location.href = 'signin.html';
        });
        
    } catch (error) {
        // Close loading SweetAlert
        Swal.close();
        
        let errorMessage = error.message;
        
        // User-friendly error messages
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'This email is already registered. Please use a different email or try logging in.';
        } else if (error.code === 'auth/weak-password') {
            errorMessage = 'Password is too weak. Please use at least 6 characters.';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address. Please check your email format.';
        }
        
        // Error SweetAlert
        Swal.fire({
            icon: 'error',
            title: 'Signup Failed',
            html: `<div style="text-align: left;">${errorMessage}</div>`,
            confirmButtonText: 'Try Again'
        });
    }
}

// ✅ Login function
window.login = async (event) => {
    event.preventDefault();
    
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Basic validation
    if (!email || !password) {
        Swal.fire({
            icon: 'warning',
            title: 'Missing Information',
            text: 'Please enter both email and password',
            confirmButtonText: 'OK'
        });
        return;
    }

    // Show loading state
    Swal.fire({
        title: 'Signing In...',
        text: 'Please wait',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("User signed in:", user);
        
        // Success message
        Swal.fire({
            icon: 'success',
            title: 'Welcome Back!',
            text: 'You have successfully signed in',
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            window.location.href = 'index.html';
        });
        
    } catch (error) {
        // Close loading SweetAlert
        Swal.close();
        
        let errorMessage = error.message;
        
        // User-friendly error messages
        if (error.code === 'auth/user-not-found') {
            errorMessage = 'No account found with this email. Please check your email or sign up.';
        } else if (error.code === 'auth/wrong-password') {
            errorMessage = 'Incorrect password. Please try again.';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email address format.';
        } else if (error.code === 'auth/too-many-requests') {
            errorMessage = 'Too many failed attempts. Please try again later.';
        }
        
        // Error SweetAlert
        Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            html: `<div style="text-align: left;">${errorMessage}</div>`,
            confirmButtonText: 'Try Again'
        });
    }
}

// ✅ Logout function
window.logout = async () => {
    // Confirmation dialog
    const result = await Swal.fire({
        icon: 'question',
        title: 'Logout Confirmation',
        text: 'Are you sure you want to logout?',
        showCancelButton: true,
        confirmButtonText: 'Yes, Logout',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6'
    });
    
    if (result.isConfirmed) {
        try {
            await signOut(auth);
            console.log("User signed out");
            
            // Success message
            Swal.fire({
                icon: 'success',
                title: 'Logged Out!',
                text: 'You have been successfully logged out',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                window.location.href = 'signin.html';
            });
        } catch (error) {
            console.error("Logout error:", error);
            
            // Error SweetAlert
            Swal.fire({
                icon: 'error',
                title: 'Logout Failed',
                text: 'There was an error while logging out. Please try again.',
                confirmButtonText: 'OK'
            });
        }
    }
}