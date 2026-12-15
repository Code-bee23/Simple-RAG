# Simple RAG – Document Question Answering System

A beginner-friendly Retrieval-Augmented Generation (RAG) application that allows users to ask questions about their own documents and receive AI-generated answers based on retrieved information.

Built using Python, FastAPI, ChromaDB, Sentence Transformers, and Groq.

## 🚀 Features

- **Document Loading:** Reads custom `.txt` documents from a knowledge folder.
- **Text Chunking:** Splits large documents into smaller searchable chunks.
- **Embeddings:** Uses Sentence Transformers to convert text into numerical vectors.
- **Vector Database:** Stores and searches document embeddings using ChromaDB.
- **Semantic Search:** Retrieves relevant information based on the meaning of user questions.
- **AI-Powered Responses:** Uses Groq LLM to generate context-aware answers.
- **Source Tracking:** Displays the source documents used to generate responses.
- **Interactive UI:** Provides a simple ChatGPT-style interface using HTML, CSS, and JavaScript.
- **Knowledge Boundary:** Instructs the AI to acknowledge when information is unavailable in the provided documents.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | Web API and backend |
| Sentence Transformers | Text embeddings |
| ChromaDB | Vector database |
| Groq API | AI answer generation |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend interactions |

## 🏗️ Project Architecture

The application follows this workflow:

1. Load documents from the knowledge folder.
2. Split documents into smaller chunks.
3. Generate embeddings using Sentence Transformers.
4. Store embeddings and text in ChromaDB.
5. Convert the user's question into an embedding.
6. Retrieve the most relevant document chunks.
7. Pass the retrieved context to the Groq LLM.
8. Generate and display the final answer with source information.

## 📂 Project Structure

```text
Simple-RAG/
│
├── knowledge/
│   └── company_faq.txt
│
├── chroma_db/
│
├── static/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── app.py
├── web_app.py
├── .env
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Simple-RAG
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it:

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install chromadb sentence-transformers groq python-dotenv
pip install "fastapi[standard]"
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Get your API key from the [Groq Console](https://console.groq.com/keys).

Never upload your actual API key to GitHub.

### 5. Add your documents

Place your `.txt` knowledge documents inside the `knowledge/` folder.

You can replace the sample FAQ with your own text documents.

### 6. Run the application

Start the FastAPI server:

```bash
uvicorn web_app:app --reload
```

### 7. Open the application

Visit:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

## 💬 Example Questions

Try asking:

- How many annual leave days do employees receive?
- What is the yearly learning budget?
- What are the IT help desk support hours?
- What is the company Wi-Fi password?

The application retrieves relevant information from the available documents and generates answers using the LLM.

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key required for Groq LLM access |

## 🎯 Learning Outcomes

This project demonstrates practical implementation of:

- Retrieval-Augmented Generation (RAG).
- Text chunking and preprocessing.
- Embedding generation.
- Vector databases and semantic search.
- Retrieval and LLM integration.
- Building AI-powered applications using FastAPI.

## 🔮 Future Improvements

- Support for PDF and DOCX documents.
- Multiple document uploads.
- Conversation memory.
- Improved chunking strategies.
- Document-level source citations.
- User authentication and document access control.

## 👩‍💻 Author

**Gauri**
---

⭐ If you find this project useful, consider giving the repository a star!
