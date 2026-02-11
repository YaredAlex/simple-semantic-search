// import { OpenAIEmbeddings } from "@langchain/openai";

// const embeddings = new OpenAIEmbeddings({
//     model: "text-embedding-3-small",
//     apiKey: process.env.OPENAI_API_KEY,
// });

import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";

export const gemmaEmbeddings = new HuggingFaceTransformersEmbeddings({
    model: "sentence-transformers/embeddinggemma-300m",
});

export const miniLMEmbeddings = new HuggingFaceTransformersEmbeddings({
    model: "sentence-transformers/all-MiniLM-L6-v2",
});
