import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";

export const gemmaEmbeddings = new HuggingFaceTransformersEmbeddings({
    model: "sentence-transformers/embeddinggemma-300m",
});

export const miniLMEmbeddings = new HuggingFaceTransformersEmbeddings({
    model: "sentence-transformers/all-MiniLM-L6-v2",
});
const candidateSkills = "Experienced in python django";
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
    miniLMEmbeddings
);

const results = await vectorStore.similaritySearch(
    candidateSkills,
    3 // top K matches
);

console.log(results);


// async function matchJobs(jobs, candidateSkills) {

//     const documents = jobs.map(job => ({
//         pageContent: job.description,
//         metadata: { id: job.id },
//     }));

//     const vectorStore = await MemoryVectorStore.fromDocuments(
//         documents,
//         embeddings
//     );

//     const results = await vectorStore.similaritySearch(candidateSkills, 5);

//     return results.map(r => ({
//         jobId: r.metadata.id,
//         description: r.pageContent,
//     }));
// }
