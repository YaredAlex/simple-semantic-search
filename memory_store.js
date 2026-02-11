import { MemoryVectorStore } from "langchain/vectorstores/memory";

const jobs = [
    { id: 1, description: "Looking for React and Node.js developer" },
    { id: 2, description: "Python Django backend engineer required" },
    { id: 3, description: "Flutter mobile app developer needed" },
];

// Convert text to documents
const documents = jobs.map(job => ({
    pageContent: job.description,
    metadata: { id: job.id },
}));

// Create vector store in memory
const vectorStore = await MemoryVectorStore.fromDocuments(
    documents,
    embeddings
);
