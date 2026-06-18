# Video Meet App 

Video Meet App is a full-stack, real-time video conferencing application featuring WebRTC video streaming and custom multi-client socket communication architecture. Built using the MERN stack, it enables peer-to-peer visual interfaces for synchronized virtual rooms.

##  Key Architectural Attributes
* **WebRTC Video Streams:** Direct peer-to-peer real-time media track injection.
* **Custom Socket Signaling Gateway:** Backed by Node.js, Express, and Socket.io for immediate connection token handshake execution.
* **Persistent History Tracking:** Integrated with MongoDB database records for seamless logging and storage management.
* **Polished Frontend Interface:** Built using React and modern component styling frameworks.

---

##  System Architecture
The application splits its environment into two dedicated layers:

* **`/backend`:** Node.js server engine executing environment port configurations dynamically for production hosting pipelines.
* **`/frontend`:** Highly modularized React workspace routing real-time room entries via functional hooks.

---

##  Local Installation & Launch

### Prerequisites
* Node.js (v18+ recommended)
* Local MongoDB Service running on `127.0.0.1:27017`

### 1. Run the Backend
```bash
cd backend
npm install
npm run dev
