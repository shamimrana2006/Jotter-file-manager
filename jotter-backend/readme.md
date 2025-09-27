# JOTTER – File Manager (Backend)

A TypeScript-powered backend for the **Jotter File Manager** project.  
This server manages authentication, file handling, and integrations with Google OAuth and SMTP services.

---

## Features
- User Authentication (JWT + Google OAuth2)
- File Upload & Management (Multer + MongoDB)
- Email Service via SMTP (Nodemailer)
- Secure Password Hashing (bcryptjs)
- CORS-enabled API for frontend communication
- Built with **TypeScript + Express + MongoDB**

---

## Tech Stack
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT + Passport Google OAuth2
- **File Handling:** Multer
- **Mail Service:** Nodemailer (SMTP)
- **Env Config:** dotenv

---

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/your-username/jotter-backend.git
cd jotter
cd jotter-backend

npm install

.env
PORT=3000
DB_URL=mongodb+srv://username:password@cluster0.f6qfi.mongodb.net/Jotter
SECRETEKEYJWT= fasdkjvhsadkjfhsdfgaskdufh34gh35gj3h4j3hg4234g
ORIGIN1= http://localhost:5173
SMTP_USER = example@gmail.com
SMTP_PASS = ejeiwxvsewypcsvn
GOOGLE_CLIENT_ID=GoggleID
GOOGLE_CLIENT_SECRET=SECRET
BASE_URL=http://localhost:3000

npm run dev

```


# postman json:

```base 

{
	"info": {
		"_postman_id": "b1d873ae-d6ff-41d5-b84f-af565ca8be85",
		"name": "Jotter-backend",
		"schema": "https://schema.getpostman.com/json/collection/v2.0.0/collection.json",
		"_exporter_id": "36553475"
	},
	"item": [
		{
			"name": "usersApi",
			"item": [
				{
					"name": "Auth",
					"item": []
				},
				{
					"name": "userManagment",
					"item": [
						{
							"name": "ForgotPassword",
							"item": []
						}
					]
				}
			]
		},
		{
			"name": "database managment",
			"item": []
		},
		{
			"name": "files management",
			"item": []
		},
		{
			"name": "folder management",
			"item": []
		},
		{
			"name": "resetDB",
			"request": {
				"method": "GET",
				"header": [],
				"url": "http://localhost:3000/resetDB"
			},
			"response": []
		},
		{
			"name": "signUP",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "Email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "userName",
							"value": "shamimranapro",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/signUP"
			},
			"response": []
		},
		{
			"name": "signin",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/signIn"
			},
			"response": []
		},
		{
			"name": "Logout",
			"request": {
				"method": "GET",
				"header": [],
				"url": "http://localhost:3000/user/logout"
			},
			"response": []
		},
		{
			"name": "if logged in check",
			"request": {
				"method": "GET",
				"header": [],
				"url": "http://localhost:3000/user/isLogged"
			},
			"response": []
		},
		{
			"name": "change password",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "oldPassword",
							"value": "Shamim7262@",
							"type": "text"
						},
						{
							"key": "newPassword",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/changePassword"
			},
			"response": []
		},
		{
			"name": "username change",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "userName",
							"value": "Shamimrana",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/changeUserName"
			},
			"response": []
		},
		{
			"name": "forgot passowrd otp",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/forgotEmailSender"
			},
			"response": []
		},
		{
			"name": "otp check for forgot password",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "otp",
							"value": "263119",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/otpChecker"
			},
			"response": []
		},
		{
			"name": "New password set",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "token",
							"value": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJvdHAiOiIyNjMxMTkiLCJlbWFpbCI6InNoYW1pbXJhbmFwcm9mZXNzaW9uYWwyMDA1QGdtYWlsLmNvbSIsImlhdCI6MTc1ODk2OTEwMSwiZXhwIjoxNzU4OTY5NDAxfQ.0ADSe5wKnN35Cd6zuAzJdab_oux4ZY7Cr3zjvrNQxvM",
							"type": "text"
						},
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim$3",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/user/newPassword"
			},
			"response": []
		},
		{
			"name": "prfilePhotoUpload",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "formdata",
					"formdata": [
						{
							"key": "profile",
							"type": "file",
							"src": "/F:/ssss.jpg"
						}
					]
				},
				"url": "http://localhost:3000/fileM"
			},
			"response": []
		},
		{
			"name": "upload file with folder name",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "formdata",
					"formdata": [
						{
							"key": "files",
							"type": "file",
							"src": "/C:/Users/Shamim Rana/Downloads/Resume of Shamim Rana (26).pdf"
						}
					]
				},
				"url": "http://localhost:3000/upload/resume"
			},
			"response": []
		},
		{
			"name": "filter with favorite only files",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/favorite"
			},
			"response": []
		},
		{
			"name": "recent uploaded files",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/recentFile"
			},
			"response": []
		},
		{
			"name": "add to favorite folder with id",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/favorite/68d7da3cb9b8f9557370fa83"
			},
			"response": []
		},
		{
			"name": "filter with type",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/list/pdf"
			},
			"response": []
		},
		{
			"name": "get current folder files",
			"protocolProfileBehavior": {
				"disableBodyPruning": true
			},
			"request": {
				"method": "GET",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "email",
							"value": "shamimranaprofessional2005@gmail.com",
							"type": "text"
						},
						{
							"key": "password",
							"value": "Shamim7262@",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/list/resume"
			},
			"response": []
		},
		{
			"name": "Search file filter keyword and type",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "keyword",
							"value": "resume",
							"type": "text"
						},
						{
							"key": "mimeType",
							"value": "pdf",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/search"
			},
			"response": []
		},
		{
			"name": "favorite file search with keyword",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "keyword",
							"value": "shamim",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/fav_search"
			},
			"response": []
		},
		{
			"name": "any file search with keywoard",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "keyword",
							"value": "shamim",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/allSearch"
			},
			"response": []
		},
		{
			"name": "get disk Storage size",
			"protocolProfileBehavior": {
				"disableBodyPruning": true
			},
			"request": {
				"method": "GET",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/fileDetails"
			},
			"response": []
		},
		{
			"name": "filter file with date",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "date",
							"value": "2025-09-27",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/dateFilterFile"
			},
			"response": []
		},
		{
			"name": "duplicate file with id",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/duplicate/68d7da3cb9b8f9557370fa83"
			},
			"response": []
		},
		{
			"name": "file delete with id",
			"request": {
				"method": "DELETE",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/fileDelete/68d7da3cb9b8f9557370fa83"
			},
			"response": []
		},
		{
			"name": "rename file with id",
			"request": {
				"method": "PATCH",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "newName",
							"value": "Resume of shamim rana",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/rename/68d7e16be8d47e7c38898d19"
			},
			"response": []
		},
		{
			"name": "note file rewrite",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "content",
							"value": "Resume of shamim rana",
							"type": "text"
						},
						{
							"key": "id",
							"value": "68d7e292e8d47e7c38898d3c",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/textFileTile"
			},
			"response": []
		},
		{
			"name": "file title note file text fils",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "title",
							"value": "shamim er note",
							"type": "text"
						},
						{
							"key": "id",
							"value": "68d7e292e8d47e7c38898d3c",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/textFileTile"
			},
			"response": []
		},
		{
			"name": "folder create",
			"request": {
				"method": "POST",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": [
						{
							"key": "folderName",
							"value": "new folder",
							"type": "text"
						}
					]
				},
				"url": "http://localhost:3000/folderCreate"
			},
			"response": []
		},
		{
			"name": "get all folder name",
			"protocolProfileBehavior": {
				"disableBodyPruning": true
			},
			"request": {
				"method": "GET",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/allFOlders"
			},
			"response": []
		},
		{
			"name": "get file with folder name",
			"request": {
				"method": "DELETE",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/folderDelete/68d7e47ce8d47e7c38898d4b"
			},
			"response": []
		},
		{
			"name": "Account Delete",
			"request": {
				"method": "DELETE",
				"header": [],
				"body": {
					"mode": "urlencoded",
					"urlencoded": []
				},
				"url": "http://localhost:3000/accountDelete/"
			},
			"response": []
		}
	]
}

```