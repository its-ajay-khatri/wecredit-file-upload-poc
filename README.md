# 📁 Store My Files – Cloud Storage API

## 🚀 Overview

This project is a backend API service that allows users to upload and retrieve files using cloud storage.

The system supports multipart file uploads, validates file types and size, stores metadata in a database, and logs every operation for audit purposes.

> ⚡ Note: Instead of Google Cloud Storage, **Supabase Storage** was used due to billing/prepayment constraints while still fulfilling the cloud storage requirement.

---

## 🧠 Features

* 📤 Upload files using multipart/form-data
* ✅ File validation (type + size limit)
* 🔐 Blocks executable files (`.exe`, `.sh`, `.bat`)
* ☁️ Uploads files to cloud storage (Supabase)
* 🔗 Returns public URL of uploaded file
* 🗄️ Stores file metadata in MongoDB
* 📊 Logs every upload lifecycle (init, success, failure)
* 📥 Fetch file metadata via API

---

## 🛠️ Tech Stack

* **Backend**: Node.js
* **Framework**: Express.js
* **Database**: MongoDB
* **Cloud Storage**: Supabase
* **File Upload Middleware**: Multer

---

## 📦 Functional Details

### 🔹 File Upload

* Accepts `multipart/form-data`
* Supported formats:

  * JPG, PNG, PDF, TXT
* Max file size:

  * **10MB**
* Filenames are sanitized and made unique using UUID
* File is uploaded to Supabase Storage bucket
* Public URL is returned

---

### 🔹 Metadata Storage

Each uploaded file stores:

* Original file name
* Stored file name
* File size
* MIME type
* Cloud URL
* Upload timestamp

---

### 🔹 Logging

Each request logs:

* Upload initialization
* Upload success/failure
* Error message (if any)
* Trace ID for tracking

---

## 📡 API Endpoints

---

### 📤 Upload File

**Endpoint**

```http
POST /api/files/upload
```

**Request (form-data)**

| Key  | Type | Value         |
| ---- | ---- | ------------- |
| file | File | (Select file) |

**Example (cURL)**

```bash
curl -X POST http://localhost:3000/api/files/upload \
  -F "file=@sample.pdf"
```

**Response**

```json
{
  "fileId": "66123abc...",
  "url": "https://xyz.supabase.co/storage/v1/object/public/..."
}
```

---

### 📥 Get File Metadata

**Endpoint**

```http
GET /api/files/:id
```

**Example**

```http
GET /api/files/66123abc...
```

**Response**

```json
{
  "_id": "66123abc...",
  "original_name": "sample.pdf",
  "stored_name": "171234-uuid-sample.pdf",
  "cloud_path": "...",
  "public_url": "...",
  "size": 102400,
  "mime_type": "application/pdf",
  "createdAt": "2026-04-20T12:00:00.000Z"
}
```

---

## ⚙️ Installation & Setup

### 🔹 1. Clone Repository

```bash
git clone https://github.com/its-ajay-khatri/wecredit-file-upload-poc.git
cd <your folder name>
```

---

### 🔹 2. Install Dependencies

```bash
npm install
```

---

### 🔹 3. Setup Environment Variables

Create a `.env` file:

```env
PORT=3000
MONGO_URI=mongo-db-string-url

SUPABASE_KEY=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_BUCKET_NAME=your-bucket-name
```

---

### 🔹 4. Start MongoDB

Make sure MongoDB is running locally.

---

### 🔹 5. Configure Supabase

* Create a project in Supabase
* Create a storage bucket
* Enable public access
* Add policies:

  * INSERT → `true`
  * SELECT → `true`

---

### 🔹 6. Run Application

```bash
npm start
```

Server will run on:

```id="6k3p1r"
http://localhost:3000
```

---

## 🔐 Security Measures

* Blocks executable file uploads
* File type validation via MIME type
* File size restriction (10MB)
* Unique filename generation
* Row Level Security policies in Supabase

---

## ⚠️ Limitations

* Public bucket used (for simplicity)
* No authentication implemented
* No file delete/update API

---

## 🚀 Future Enhancements

* 🔐 Private bucket with signed URLs
* 🗑️ File delete API
* 🔑 Authentication & authorization
* 📊 Advanced logging (Winston / external tools)
* 🐳 Docker support

---

## 📌 Conclusion

This project demonstrates a real-world backend system handling:

* File uploads
* Cloud storage integration
* Metadata persistence
* Audit logging

It follows clean architecture and production-level practices suitable for scalable systems.

---


## POV Some demo file links as below that are uploaded in cloud storage and can be accessed by an end user
* https://gtvwkwpugpidegmgckes.supabase.co/storage/v1/object/public/wecredit-assessment-uploads/1776709133574-0155c7f1-1d20-4a22-8f5a-1c5ca48b4a90-mongo-db-logs-schema.png
* https://gtvwkwpugpidegmgckes.supabase.co/storage/v1/object/public/wecredit-assessment-uploads/1776708929341-eaa17c22-18fd-42a0-9dd5-acd0fa4884bb-MongoDB_Notes.pdf
* https://gtvwkwpugpidegmgckes.supabase.co/storage/v1/object/public/wecredit-assessment-uploads/1776695408849-8cef4c8f-766d-41b4-8989-626bc67e51ae-Assignment__Store_My_Files__Cloud_Storage_API.pdf


## postman collection can be found in working-snapshots folder, 

* *Note*: Simply import the json file in postman to use the APIs