# This file contains the entire frontend code of A Job Search portal site Project, NEXIO. 

- Follow the steps below

## Installation
git clone https://github.com/nexioevida-main/Nexio.git || your existing repo 
- cd your repo 
- npm install || to install npm packages, ensure you have node installed on your pc
- npm run dev || to run the code - http://localhost:5173 

# Note:
- Pages are mounted in App.jsx 

## Routes: 
- Chenge the link in env during production
- The following routes were used:
    - /profile  === localhost:5173/profile 
    - /dashboard
    - /signin
    - /signup

POST /api/auth/register

POST /api/auth/login

POST /api/auth/google

POST /api/auth/logout 

http://localhost:5173/create-profile

    /api/profile/upload
    /api/profile/add-skill
    /api/profile/delete-skill
    /api/profile/add-response
    /api/profile/delete-response
    /api/profile/save-profile