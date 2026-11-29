# Project 8: L'Oréal Chatbot

L’Oréal is exploring the power of AI, and your job is to showcase what's possible. Your task is to build a chatbot that helps users discover and understand L’Oréal’s extensive range of products—makeup, skincare, haircare, and fragrances—as well as provide personalized routines and recommendations.

## 🚀 Launch via GitHub Codespaces

1. In the GitHub repo, click the **Code** button and select **Open with Codespaces → New codespace**.
2. Once your codespace is ready, open the `index.html` file via the live preview.

## ☁️ Cloudflare Note

When deploying through Cloudflare, make sure your API request body (in `script.js`) includes a `messages` array and handle the response by extracting `data.choices[0].message.content`.

Enjoy building your L’Oréal beauty assistant! 💄

## Set up the class Worker

1. Copy the public Worker URL provided by your instructor and paste it into `WORKER_URL` at the top of `script.js`.
2. Open `index.html` in your local web preview.
3. Ask a product question, then send a follow-up that depends on your first question. Try an unrelated question to check that the advisor stays on topic.

The class Worker handles the connection to OpenAI. Students only need the public Worker URL.

## Deploy a Worker for the class (instructors)

1. Sign in to Cloudflare with Wrangler from this folder using `npx wrangler login`.
2. Run `npx wrangler deploy`. Wrangler uses the Worker file and the rate limit binding in `wrangler.toml`.
3. In the Cloudflare dashboard, open the Worker and add `OPENAI_API_KEY` under Settings → Variables and Secrets as a **Secret**. Keep the key in Cloudflare. You can also enter it at the private prompt from `npx wrangler secret put OPENAI_API_KEY`.
4. Share the public HTTPS Worker address with your students and follow the setup steps above to test it.

If using your own Worker, the binding in `wrangler.toml` allows approximately eight requests per minute per IP within a Cloudflare location. Responses are capped at 250 output tokens.

## Publish and submit

Commit your changes to your classroom repo and push them to GitHub. In **Settings → Pages**, publish from the root of your branch if your repo is configured for branch publishing. Open the published site in a private window and send a real chat message. Use the GitHub Pages URL in the submission document and export the document as a PDF for HQ.
