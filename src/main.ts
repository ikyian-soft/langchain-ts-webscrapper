import { RecursiveUrlLoader } from "@langchain/community/document_loaders/web/recursive_url"
import { compile } from "html-to-text"
import fs from "fs";

async function main(url: string, maxDepth:number = 1){
  const compiledConvert = compile({ wordwrap: 130 }); // returns (text: string) => string;
  
  const loader = new RecursiveUrlLoader(url,  {
    extractor: compiledConvert,
    maxDepth: maxDepth,
    excludeDirs: ["/docs/api/"],
  })
  console.log("loading docs");
  const docs = await loader.load()
  console.log(`loaded ${docs.length} docs`);
  return docs;
}

const baseURL = "https://docs.langchain.com/oss/python/langchain";

main(baseURL, 5).then(async (docs) => {

  // console.log(res);
  const outputFile = "docs.json";
  console.log("saving docs")
  await fs.promises.writeFile(outputFile, JSON.stringify(docs, null, 2));
  console.log(`saved docs in ${outputFile}`);
}).catch(err => {
  console.error(err);
});
