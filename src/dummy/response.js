export const signupResponse = {
  // ✅ Successful signup
  success: {
    status: 200,
    data: {
      message: "Signup successful",
      status: 200,
      suggestions: null,
    },
  },

  // ❌ User already exists (409)
  userExists: {
    status: 409,
    data: {
      path: "/api/signup",
      suggestions: ["Sid229", "Sid940", "Sid311"],
      error: "UserId Conflict",
      message: "UserId 'sidh9859' already exists.",
      timestamp: "2025-09-04T11:02:36.046757",
      status: 409,
    },
  },

  // ❌ Validation error (400)
  validationError: {
    status: 400,
    data: {
      timestamp: "2025-09-04T11:04:40.556164",
      status: 400,
      error: "Validation Failed",
      message:
        "{firstName=First name must be between 2 and 50 characters, lastName=Last name must be between 2 and 50 characters, dob=Date of Birth must be in dd-MM-yyyy format, email=Email should be valid}",
      path: "/api/signup",
    },
  },

  // ❌ Wrong URL (404)
  notFound: {
    status: 404,
    data: {
      timestamp: "2025-09-04T11:18:38.187923",
      status: 404,
      error: "Not Found",
      message: "The requested URL was not found on this server",
      path: "/api/auth/signup",
    },
  },

  // ❌ Generic server error (500)
  serverError: {
    status: 500,
    data: {
      timestamp: "2025-09-04T11:30:00.000000",
      status: 500,
      error: "Internal Server Error",
      message: "Something went wrong on the server.",
      path: "/api/signup",
    },
  },
};



export const loginResponse = {
  // ✅ Successful login
  success: {
    status: 200,
    data: {
      accessToken:
        "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJzaWRoOTg1OSIsImlhdCI6MTc1Njk2NTQ1NiwiZXhwIjoxNzU2OTY2MzU2fQ.qvEpcBeRzGCZcHiLfcg-R6Q-_IfTgGsrV4uKBSJ-RLqKk7NePRUj-eaLPUXsC3HMkCFHnigCwpB6wrmz-47W5Q",
      refreshToken:
        "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJzaWRoOTg1OSIsImlhdCI6MTc1Njk2NTQ1NiwiZXhwIjoxNzU3NTcwMjU2fQ.2cNiB_NmVof4ovrIajRSqScTiqmWNlr1PyuFyvLdQARFwpGde-DqdpgdjMp3ZXRj4UUvSNRMDrSdSNFCeFT8_w",
      tokenType: "Bearer",
    },
  },

  // ❌ Wrong credentials
  invalidPassword: {
    status: 401,
    data: {
      message: "Incorrect password",
    },
  },

  // ❌ User not found
  userNotFound: {
    status: 404,
    data: {
      message: "User not found",
    },
  },

  // ❌ Server error
  serverError: {
    status: 500,
    data: {
      message: "Something went wrong on the server",
    },
  },
};
