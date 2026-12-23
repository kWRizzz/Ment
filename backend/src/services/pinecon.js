import { Pinecone } from '@pinecone-database/pinecone';


const pc = new Pinecone(); // reads PINECONE_API_KEY

await pc.indexes.create({
  name: 'metos',
  schema: {
    fields: {
      chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
    },
  },
  waitUntilReady: true,
  suppressConflicts: true,
});

const index = pc.index({ name: 'quickstart', namespace: '__default__' });