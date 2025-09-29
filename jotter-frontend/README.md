# Jotter only mobile device

# 🎨 JOTTER – File Manager (Frontend)

Frontend of the **Jotter File Manager** project built with **React, Vite, TailwindCSS** and integrated with the backend API.  
This client-side app provides a clean UI for file management, authentication, and document viewing.

---

## Features

- Fast build & dev server with Vite
- Styled with TailwindCSS + Material Tailwind
- Authentication UI with JWT + Google OAuth support
- File upload, view & manage
- PDF viewer integration (`react-pdf`)
- Toast notifications (`react-toastify`)
- API requests handled with Axios
- Routing handled with React Router v6

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** TailwindCSS + Material Tailwind
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **PDF Viewer:** React-PDF
- **Notifications:** React-Toastify

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/jotter-frontend.git
cd jotter
cd jotter-frontend
npm install

.env.local
VITE_BASEURL= http://localhost:3000

```

# deploy on AWS:

```base

create or exist user instances open:
add security group inbound port public
add locally windows inbound :
start => windows defender firewall with advanced security => inbound => add rule => port => tcp add port number only => next next next finished

npm run build and try to run with npx
then try to pm2


when some more error then analysis with chatgpt and get this code you can try with this or analysis again with this command :

pm2 start cmd --name myapp -- /c "npx serve dist --listen tcp://0.0.0.0:3005"
```

# some error production :

```base

 await navigator.clipboard.writeText

 this navigator is not working so use fallback
 try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        // fallback
        const temp = document.createElement("textarea");
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      toast.success("Copied to clipboard!");
    } catch (err) {
      toast.error("Copy failed!");
      console.error(err);
    }

```
